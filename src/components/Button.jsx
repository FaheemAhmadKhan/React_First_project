
const Button = ({ backgroundColor }) => {
    return (
        <div className='mt-4'>
            <button className={`${backgroundColor} text-white px-4 py-2 rounded-md hover:opacity-80 transition-opacity duration-200`}>
                Click me
            </button>
        </div>
    )
}

export default Button
