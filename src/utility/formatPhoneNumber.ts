export function formatPhoneNumber(value:string):string{
    const originalValue = value.replace(/\D/g, '')
    console.log("Supp bitch")
    
    let formatted = originalValue
    if(originalValue.length>3){
        formatted= originalValue.slice(0,3) + '-' + originalValue.slice(3)
    }
    if(originalValue.length>6){
        formatted = originalValue.slice(0,3) + '-' 
        + originalValue.slice(3,6) + '-'
        + originalValue.slice(6,10)
    }
    return formatted
}