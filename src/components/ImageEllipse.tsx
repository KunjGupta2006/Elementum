const ImageEllipse = (url:string) => {
  return (
    <div className="w-full h-full transform transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-pointer">
        <img src={url} alt="person-image" className="w-full h-full object-cover rounded-full" />
    </div>
  )
}

export default ImageEllipse;