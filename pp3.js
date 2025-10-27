function findLargest(arr) 
{
    let largest = arr[0];
    for (let number of arr)
    {
        if (number > largest) 
        {
            largest = number;
        }
    }
    return largest;
}

console.log(findLargest([3, 7, 2, 9, 5])); 
