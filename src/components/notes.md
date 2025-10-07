 http requect
 -------------------
 fetch()
 exios()


 useeffect usecase proble solution for settimeout,setinreval fun ->

 const [ count , setcount] = useState(0);

   useEffect(() => {
    const  interval = setInterval(() => {
   setcount((initialvalue)=> initialvalue = initialvalue+1 );
    },1000 );

//---> NOTE its used for clean up memo that created by useeffect issu or setinterval fun|^

  return () =>{
    clearInterval(interval)   
  } 


  }, []);