

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import FormRow from "../../ui/FormRow";
import { useCreateCabin } from "./useCreateCabin";
import { useEditCabin } from "./useEditCabin";



function CreateCabinForm({cabinToEdit = {}, onCloseModal}) {
  const {id: editId, ...editValues} = cabinToEdit;
  const isEditSession = Boolean(editId);

  const {register, handleSubmit, reset, getValues, formState} = useForm({
    defaultValues: isEditSession ? editValues: {}
  });
  const {errors} = formState;

  
  const {isCreating, createCabin} = useCreateCabin();
  const {isEditing, editCabin} = useEditCabin();


  // just to centralize both is editing and is creating
  const isSaving = isCreating || isEditing;
  

  function onSubmit(data) {
      const image = typeof data.image === 'string' ? data.image: data.image[0]

    if(isEditSession) 
      editCabin(
        {newCabinData: {...data, image}, id: editId},
        {onSuccess: () => {
          reset(),
          onCloseModal?.()
        }
          
        }
      );
    else 
      createCabin(
        {...data, image: image}, 
        {onSuccess: () => {
          reset(),
          onCloseModal?.()
        }
        }
      );
  }

  
    function onError(/*errors*/) {
    // console.log(errors) this is not being used, leaving it here to know it exists
    }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)} 
    type={onCloseModal ? "modal" : "regular"}>
     <FormRow label="Cabin name" error={errors?.name?.message}>
       <Input type="text" id="name" disabled={isSaving} {...register('name', {
          required: "This field is required" 
        })}/>
     </FormRow>

      <FormRow label="Maximum Capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" disabled={isSaving} {...register('maxCapacity', {
          required: "This field is required",
          min: {
            value: 1,
            message: 'This field requires at least 1'
          }
        })} />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" disabled={isSaving} {...register('regularPrice',{
          required: "This field is required",
          min : {
            value: 1,
            message: 'Price should be higher than 0'
          }

      })} />
       
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        
        <Input type="number" id="discount" defaultValue={0} disabled={isSaving} {...register('discount', {
          required: "This field is required",
          validate: (value) => value < getValues().regularPrice || 'discount should be less than the price'
        })}/>
      </FormRow>

      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea type="number" id="description" disabled={isSaving} defaultValue="" {...register('description', {
          required: "This field is required"
        })}/>
      </FormRow>

      <FormRow label="Cabin photo">
        <FileInput id="image" accept="image/*"{...register('image', {
          required: isEditSession? false: "This field is required"
        })}/>
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button onClick={() => onCloseModal?.()} variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isSaving}>{isEditSession ? 'Edit Cabin': 'Add cabin'}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
