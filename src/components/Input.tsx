export default function Input({placeholder,reference}:{placeholder:string, reference:any}){
    return <div className="">
        <input ref = {reference} type="text" className="px-2 py-2 border rounded m-2" placeholder={placeholder} />
        
    </div>
}