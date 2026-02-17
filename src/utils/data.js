export function formatISODate(date = new Date()){
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

export function getLast7Days(){
    const today = new Date();
    const days = [];

    for (let i = 6; i >= 0; i--){
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        days.push(formatISODate(d));    
    }

    return days;
}

export function isFutureDate(isoDate){
    return isoDate > formatISODate(new Date());
}