// import { useState } from "react";
import CreateCabinForm from "./CreateCabinForm";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";


function AddCabin() {
    return (
        <div>
            <Modal>
                <Modal.Open opens="add-cabin">
                    <Button>Add new Cabin</Button>
                </Modal.Open>
                <Modal.Window name="add-cabin">
                    <CreateCabinForm />
                </Modal.Window>

            </Modal>
        </div>
    )
}




// ****************version not using compund component***********
// function AddCabin() {
//     const [isOpenModal, setIsOpenModal] = useState(false);

//     return (
//         <div>
//          <Button onClick={()=> setIsOpenModal((show) => !show)}> Add new cabin </Button>

//         {isOpenModal && 
//             <Modal onClose={() => setIsOpenModal(false)}>
//                 <CreateCabinForm  onCloseModal={() => setIsOpenModal(false)}/>
//             </Modal> }
//         </div>
//        )
// }

export default AddCabin
