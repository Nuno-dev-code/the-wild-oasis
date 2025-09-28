import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

  export function useGetBookings() {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();

  //  Filter 
  const filterValue = searchParams.get("status");
    const filter = !filterValue || filterValue === "all" ? null : {field: "status", value: filterValue};

  // SORT
  const sortBy = searchParams.get("sortBy") || "startDate-desc";
  const [field, direction] = sortBy.split("-");  
  const sort = {field, direction};

  // Pagination

   const page = !searchParams.get('page') ? 1 : Number(searchParams.get('page'));


   
    const {isLoading, data: {data: bookings, count}= {}, /*error,*/} =useQuery({
    queryKey: ['bookings', filter, sort, page], //here the filter&sort&page are used to invalidate the query when it changes, its like the dependecy array in useEffect
    queryFn: ()=> getBookings({filter, sort, page}),
  })



  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if(page < pageCount)
    queryClient.prefetchQuery({
    queryKey: ['bookings', filter, sort, page+1],
    queryFn: ()=> getBookings({filter, sort, page: page+1}), //Just with this, we will prefetch the next page of bookings
    })

  if(page > 1)
    queryClient.prefetchQuery({
    queryKey: ['bookings', filter, sort, page+-1],
    queryFn: ()=> getBookings({filter, sort, page: page-1}), //Just with this, we will prefetch the previous page of bookings
    })


  return {isLoading, bookings, count}
}