const KEY='light-war-ar-save-v1';
const defaults={unlocked:1,bestScore:0,sound:true,haptics:true};
export function loadSave(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
export function saveData(data){try{localStorage.setItem(KEY,JSON.stringify({...loadSave(),...data}));return true}catch{return false}}
