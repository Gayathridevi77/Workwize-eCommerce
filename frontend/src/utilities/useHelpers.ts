import { SetStateAction } from "react"


export function updateForm<T extends {}>(updateFunction: (value: SetStateAction<T>) => void, data: any, key: string, value: any): void {
  let newValue: any = Object.assign({}, data)
  let movingPointer: any = newValue
  const keys = key.split('.')
  for(let i = 0; i < keys.length; i++) {
    if(i === keys.length - 1){
      movingPointer[keys[i]] = value
    } else {
      movingPointer = (i === 0 ? newValue[keys[i]] : movingPointer[keys[i]]) || {}

    }
  }
  
  // console.log(newValue)

  updateFunction({ ...newValue })
}