import { useState,useEffect } from 'react'
import { User,Phone,FileLock,Camera,Image     } from 'lucide-react';
import QRCode from 'react-qr-code';
import './App.css'

function App() {
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [picture,setPicture]=useState(null);
  const [password,setPassword]=useState('');
  const [errorchamp,setErrorchamp]=useState('');
  const [sucessSMS,setsuccesSMS]=useState('');
  const [previewImg,setPreviewImg]=useState('');
  const [data,setData]=useState([]);

//  send the data for the backEnd
  const SendData= async()=>{
    if(!name || !phone || !password || !picture){
        setErrorchamp('Tous les champs sont requis');
        setsuccesSMS('');
    }else{

      const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('password', password);
    formData.append('picture', picture);
      try {
        const res=await fetch(`http://localhost:5000/clients/ajoute`,
          {
            method: 'POST',
            body: formData
          }
        );
        const data=await res.json();
        if(res.ok){
            setErrorchamp('');
            setName('');
            setPhone('');
            setPassword('');
            setPicture(null)
            setsuccesSMS('donné enregister avec succes')
            getInfos();
        }else{
          setErrorchamp(data.error || 'erreur lors de l\'enregistrelent'),
          setErrorchamp('');
          setsuccesSMS('');
        }

        
      } catch (error) {
        console.log(`erreur sur la methoode Post : ${error} `)
        
      }
    }
  }

   // get the data for display
  const getInfos = async () => {
    try {
      const res = await fetch('http://localhost:5000/clients/list');
      if (res.ok) {
        const donne = await res.json();
        setData(donne);
      } else {
        console.error('Erreur récupération');
      }
    } catch (error) {
      console.error('Erreur GET :', error);
    }
  };

  useEffect(() => {
    getInfos();
  }, []);


  return (
    <>
     <div className='h-screen w-screen grid lg:grid-cols-2 gap-1 m-5  '> 
      {/* my principal container registre */}
      <div className='w-[90%] h-min shadow-md/30 rounded-md p-4  '>
      {/* panelname */}
        <div className='text-center text-lg text-gray-500 font-bold my-2'>Enregistrement</div>

        {/* champs name */}
        <div className='my-4'>
          <div className='text-sm text-gray-500 font-semibold'>Enrez votre nom</div>
          <div className='relative '>
            <input value={name} onChange={(e)=>setName(e.target.value)} type="text" className='w-full px-7 py-1 appearance-none border border-gray-300 focus:outline-gray-500 rounded-md '/>
            <User className='absolute left-1 top-1 text-gray-500'/>
          </div>
        </div>

         {/* champs numero */}
        <div className='my-4'>
          <div className='text-sm text-gray-500 font-semibold'>Enrez votre télephone</div>
          <div className='relative '>
            <input value={phone} onChange={(e)=>setPhone(e.target.value)} type="number" min={0} className='w-full  px-7 py-1 appearance-none border border-gray-300 focus:outline-gray-500 rounded-md '/>
            <Phone  className='absolute left-1 top-1 text-gray-500'/>
          </div>
        </div>

         {/* champs password */}
        <div className='my-4'>
          <div className='text-sm text-gray-500 font-semibold'>Enrez votre code</div>
          <div className='relative '>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type="text" min={0} className='w-full  px-7 py-1 appearance-none border border-gray-300 focus:outline-gray-500 rounded-md '/>
            <FileLock   className='absolute left-1 top-1 text-gray-500'/>
          </div>
        </div>

        {/* champs picture */}
        <div className='my-4 flex justify-center'>
          <div>
            <div className='relative group cursor-pointer '>
              {/* masque the image */}
              <label htmlFor='imageUpload' className='cursor-pointer group-hover:bg-gray-200 border p-2 border-gray-200  rounded-md text-sm text-gray-500 font-semibold text-center '>Prendre une Photo</label>
              <label >
                <input id='imageUpload' className='hidden' type="file" accept='image/*' onChange={(e)=>{ console.log(e.target.files[0]),setPreviewImg(URL.createObjectURL(e.target.files[0])), setPicture(e.target.files[0])}} />
              </label>
              {/* display image uploaded */}
              {picture && <div className='flex justify-center'><img src={previewImg} alt="image" className=' my-3 border text-center border-gray-300  w-25 h-25 rounded-full  object-contain ' /> </div>}
              <Camera    className='absolute left-14 top-8.5 text-gray-500 hidden group-hover:block'/>
              
            </div>
          </div>
        </div>

        {/* save button */}
        <div className='flex justify-center p-5'>
         <div onClick={SendData} className=' cursor-pointer text-center bg-gray-500 hover:bg-gray-800 p-2 text-sm font-bold text-white w-min rounded-sm '>Enregistrer</div>
        </div>
        {errorchamp && <div className='p-2 bg-red-200 text-sm text-red-700 font-semibold text-center rounded-md'>{errorchamp}</div> }
        {sucessSMS && <div className='p-2 bg-green-200 text-sm text-green-700 font-semibold text-center rounded-md'>{sucessSMS}</div> }
      </div>

      {/* container display donné */}
      {data &&
      <>
      <div className='p-5'>
        <div className='text-md font-semibold text-gray-700 p-4 text-center'>Liste des données de la base de donnée</div>
       
          
          {/* list of datat  */}
          {data.map((item,index)=>(
             <div className='flex justify-center my-2'>
          <div key={item.id} className='flex rounded-md shadow-md/20 p-2 space-x-4 items-center w-[90%] justify-between'>
            <div className='flex space-x-5 items-center'>
              <img src={`../backEnd/stockImg/${item.photo}`} alt={`image : ${item.photo}`}  className='w-15 h-15 object-contain rounded-full border border-gray-200'/>
              <div className='text-sm text-gray-500 font-semibold'>
                <div className='my-2'>{`Nom : ${item.nom}`}</div>
                <div className='my-2'>{`Numéro : ${item.telephone}`}</div>
              </div>
            </div>
            <QRCode value={item.code} size={50} />


          </div>
            </div>
          ))}
      
      </div>
      </>
      }
    
     </div>
     
    </>
  )
}

export default App
