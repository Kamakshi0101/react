import {useParams} from "react-router-dom"


const Coursedetails = () => {
    const {id}=useParams()
  return (
    <div>
        <h2>course details for course Id: {id}</h2>
    </div>
  )
}

export default Coursedetails