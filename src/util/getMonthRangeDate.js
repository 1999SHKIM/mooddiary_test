export const getMonthRangeDate = (date) => {
    const beginTimeStamp = new Date(date.getFullYear(), date.getMonth(), 1);

    const endTimeStamp = new Date(
        date.getFullYear(),
        date.getMonth()+1,
        0,
        23,
        59,
        59
    ).getTime();
    
    
    return {beginTimeStamp, endTimeStamp}

}