import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking} from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking() {


  const queryClient = useQueryClient();



  const {isPending, mutate} = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      toast.success('Booking deleted with success')

      queryClient.invalidateQueries({
        queryKey: ['bookings']
      })
    },
    onError: (err) => toast.error(err.message),
  });
return {isPending, mutate}
}