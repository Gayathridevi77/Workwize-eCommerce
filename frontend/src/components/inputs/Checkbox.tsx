import { ComponentProps, useState } from "react"

type CheckboxProps = ComponentProps<"input"> & {
  className?: string
  type?: string
  error?: string
  inputChange: (value: boolean) => void
}


const Checkbox: React.FC<CheckboxProps> = (props) => {
  const [checked, setChecked] = useState(false)
  return (
    <div className='flex flex-col mb-2 relative h-16 pl-5'>
    <div className="flex flex-row mt-3 gap-3" onClick={() => { setChecked(!checked); props.inputChange(!checked) } }>
      <div className="rounded-sm w-8 h-8 bg-white ring-1 ring-opacity-10 ring-black p-1">
        { checked && <div className="rounded-sm w-6 h-6 bg-white bg-opacity-20"></div> }
      </div>
      <label
        className="cursor-pointer grow leading-9"
      >{props.children}</label>
      </div>
      { props.error && (
        <span className="place-self-start text-left text-red-500 mt-[5px] text-xs pl-5">{ props.error }</span>
      )} 
    </div>
  )
}

Checkbox.defaultProps = {
  className: '',
  error: ''
}
export default Checkbox