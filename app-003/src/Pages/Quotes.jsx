import PageTitle from "../components/atoms/PageTitle";
const response=await fetch('https://dummyjson.com/quotes')
const data=await response.json();
const{quotes:items}=data;
export default function quotes(){
    return(
        <div>
            <PageTitle title="all Quotes"/>
            <div className="flex flex-wrap justify-center items-center gap-4 ">
{items?.map(item=>(
    <div Key={item.id} className="relative w-full max-w-75  border rounded-2xl gap-5 p-4 bg-gradient-to-r from-green-900 to-teal-800">
<div className="text-white  font-semibold">
    <h3>{item.quote}</h3>
    </div>

    <div className=" font-bold text-cyan-300 p-5">
       Name: {item.author}
        </div>

      
        </div>
))

}
            </div>
        </div>
    )
}