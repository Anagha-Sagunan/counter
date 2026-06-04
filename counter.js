let count=0
let cdisplay=document.getElementById("count")
let sdisplay=document.getElementById("saved")
function increment()
{   count=count+1
    cdisplay.innerText=count
   console.log(count)
 
}
function decrement()
{   count=count-1
    cdisplay.innerText=count
   console.log(count)
 
}
function reset()
{
   count = 0;
   cdisplay.innerText = count;
}
function save()
{
   let countstr=count+"-"
   sdisplay.innerText+=countstr
}
function clearfull()
{
   count = 0;
   cdisplay.innerText = count;
   sdisplay.innerText = "";

}
