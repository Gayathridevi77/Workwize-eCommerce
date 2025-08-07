import { ComponentProps } from "react"

type TextareaProps = ComponentProps<"textarea"> & {
  id?: string
  value?: string | number
  className?: string
  placeholder: string
  error?: string
  rows?: number
  inputChange: (value: string) => void
}


const Textarea: React.FC<TextareaProps> = (props) => {
  return (
    <div className={'flex flex-col mb-2 relative min-h-[64px] ' + props.className}>
      <label
       htmlFor={props.id}
        className="absolute px-5 translate-all duration-200 text-xs pointer-events-none"
      >{ props.placeholder }</label>
      <textarea id={props.id} rows={props.rows} value={props.value} className="mt-5 bg-yellow-100 text-black h-10 px-5 py-2 rounded-md 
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

Textarea.defaultProps = {
  id: undefined,
  value: '',
  className: '',
  error: '',
  rows: 3
}
export default Textarea