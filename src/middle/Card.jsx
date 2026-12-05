function Card({image,title,description}){
    return(
        <article className="flex flex-col gap-1 items-center justify-center bg-white rounded-2xl p-3 hover:scale-105 transition-transform duration-300">
            <img src={image} alt="Achievement" className="w-full h-52 rounded-2xl object-cover mb-3" />
            <h1 className="text-lg font-semibold">{title}</h1>
            <p>{description}</p>
        </article>
    )
}
export default Card;