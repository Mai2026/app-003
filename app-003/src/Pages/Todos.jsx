import PageTitle from "../components/atoms/PageTitle";
const response=await fetch('https://dummyjson.com/todos')
const data=await response.json();
const {todos:items}=data;
export default function Todos(){
    return(
        <div>
            <PageTitle title="All Todos"/>
            <div className="flex flex-wrap items-center justify-center gap-5 p-4" >
                {items?.map (item=>(
<div Key={item.id} className="w-full relative rounded-md shadow-xl  max-w-70 border bg-gradient-to-r from-green-400 to-green-900 p-4 font-semibold text-stone-950">
    <div>
        <h3>{item.todo}</h3>
    </div>
   <div>
   <h3 className="font-semibold text-stone-950 gap-4 p-5  "> Completed:{item.completed ? "Completed" : "Not Completed"}</h3>
</div>
    <div className="text-white p-3 bg-green-900 text-center rounded-2xl">
        <a href="">Show Todo</a>
        </div>
         </div>       
            )
  )  }

            </div>
        </div>
    )
}