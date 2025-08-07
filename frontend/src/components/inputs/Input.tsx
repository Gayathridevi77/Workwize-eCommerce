import { ComponentProps } from "react"

type InputProps = ComponentProps<"input"> & {
  id?: string
  value?: string | number
  className?: string
  placeholder: string
  type?: string
  error?: string
  inputChange: (value: string) => void
}


const Input: React.FC<InputProps> = (props) => {
  return (
    <div className={'flex flex-col mb-2 relative h-16 ' + props.className}>
      <label
        htmlFor={props.id}
        className="absolute px-5 translate-all duration-200 text-xs pointer-events-none"
      >{ props.placeholder }</label>
      <input type={props.type} value={props.value} id={props.id} className="mt-5 bg-yellow-100 text-black h-10 px-5 py-2 rounded-full 
      w-full active:ring-blue-500 focus:outline-none 
      focus-within:outline-none active:ring-1 focus:ring-1 
      focus:ring-blue-300 focus:border-blue-300  
      focus-within:ring focus-within:border-blue-300" 
      onChange={e => props.inputChange(e.target.value)}/>
      { props.error && (
        <span className="place-self-start text-left text-red-500 mt-[5px] text-xs pl-5">{ props.error }</span>
      )} 
    
    </div>
  )
}

Input.defaultProps = {
  id: undefined,
  value: undefined,
  className: '',
  type: 'text',
  error: ''
}
export default Input