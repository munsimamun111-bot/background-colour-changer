 const body=document.getElementById('body');
 const button=document.querySelectorAll('li');

 /*const redColor = document.querySelector(.red);
 redColor.addEventListener('click', function(){
    body.style.backgroundColor:'#ff7675'
 })*/
button.forEach(function(value){
value.addEventListener('click',function(){
   let className=this.classList[0];
   let color='';
   if(className==='red'){
    color='#ff7675';
   }
     if(className==='green'){
    color='#81ecec';
   }
     if(className==='blue'){
    color='#74b9ff';
   }
     if(className==='pink'){
    color='#fd79a8';
   }

    body.style.backgroundColor=color;
});
});
