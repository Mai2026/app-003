import PageTitle from "../components/atoms/PageTitle";
const response=await fetch('https://dummyjson.com/comments')
const data = await response.json();
const{comments:items}=data;
export default function  Comment(){
return(
    <div>
<PageTitle title="All Comment"/>
<div className="flex flex-wrap items-center gap-2 justify-center" >
    {items?.map(item => (
         <div key={item.id} className="relative rounded-md shadow-md border bg-gray-100 text-gray-800 w-full max-w-75">
                            
                            <div>
                                <h3 className="font-bold">{item.body}</h3>
                                </div>
                               
                                    <div>
                                        <h3 className="font-bold text-red-900 gap-3 p-3"> Likes:{item.likes}</h3>
                                        </div>
                                        
                                         <div className="text-white p-3 bg-red-900 text-center">
                                <a href="">Show Comment</a>
                            </div>

</div>
    ) ) }

</div>
    </div>
)
}