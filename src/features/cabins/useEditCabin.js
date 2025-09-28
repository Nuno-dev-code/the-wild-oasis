import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createorUpdateCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useEditCabin() {
  const queryClient = useQueryClient();
  const {mutate: editCabin, isPending: isEditing} = useMutation(

    {mutationFn: ({newCabinData, id}) => createorUpdateCabin(newCabinData, id),
     onSuccess: () => {
      toast.success('Cabin successfuly edited');
      queryClient.invalidateQueries({
        queryKey: ["cabin"]
      });
     },
      onError: (err) => toast.error(err.message)
    }
  )

  return {isEditing, editCabin}
}