import { ShareIcon } from "../icons/ShareIcon";
interface cardProps{
  title: string,
  link: string,
  type: "youtube"| "twitter"
}
export function Card({title,link,type}:cardProps) {
  return (
    <div className="pt-3  ">
      <div className="p-4 bg-white rounded-md shadow-md border-gray-300 max-w-72 border min-h-48 min-w-72 gap-4 hover:scale-105 transition-all duration-300 ease-in-out">
        <div className="flex flex-wrap justify-between">
          <div className="flex flex-wrap items-center text-md">
            <div className="pr-2 text-gray-500 pr-2">
                <ShareIcon/>
            </div>
            {title}
          </div>
          <div className="flex">
            <div className="pr-2 text-gray-500">
              <a href={link} target="_blank"></a>
              <ShareIcon />

            </div>
            <div className="pr-2 text-gray-500">
              <ShareIcon />
            </div>
          </div>
        </div>
        <div className="p-4">
        {type==="youtube" &&  <iframe className="w-full" width="560" height="360" src={link.replace("watch?v=", "embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
        {type==="twitter" && <blockquote className="twitter-tweet">
     <a href={link.replace("x.com","twitter.com")}></a> 
   </blockquote>}
          
        </div>      
      </div>
    </div>
  );
}
