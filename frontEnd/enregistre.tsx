import {Text,View,TextInput,Button,Image,TouchableOpacity } from 'react-native';
import {useState,useEffect} from 'react'
import  * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import '../global.css';
import { useNavigation } from '@react-navigation/native';





const HomeScreen=()=>{
    const navigation = useNavigation();

    const [img,setImg]=useState(null);
    const [name,setName]=useState('');
    const [iconName,setInconName]=useState(false)
    const [phone,setPhone]=useState('');
    const [iconPhone,setInconPhone]=useState(false)
    const [code,setCode]=useState('');
    const [iconCode,setInconCode]=useState(false)
    const [champVide,setChampVide]=useState('');
    const [erreur,setErreur]=useState('');
    const [succes,setSucces]=useState('')
   
    const image=async()=>{


        // ask teh permission
        const {status}= await ImagePicker.requestMediaLibraryPermissionsAsync();
        if(status !== 'granted'){
            alert('permission requise pour accéder aux images!');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes : ImagePicker.MediaTypeOptions.Images,
            allowsEditing : true,
            quality : 1,
        });

        if(!result.canceled){
            setImg(result.assets[0].uri)
        }
    }

    //  send the data for the backEnd
  const SendData= async()=>{
    if(!name || !phone || !code || !img){
        
        setChampVide('Tous les champs sont requis');
        setSucces('');
    }else{

      const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('password', code);
    formData.append('picture', {
   uri: img,
    name: 'photo.jpg',
    type: 'image/jpeg',
} as any);

      try {
        
        const res=await fetch(`http://192.168.100.130:5000/clients/ajoute`,
          {
            method: 'POST',
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            body: formData
          }
        );
        const data=await res.json();
        if(res.ok){
            setChampVide('');
            setName('');
            setPhone('');
            setCode('');
            setImg(null)
            setSucces('donné enregister avec succes')
            // getInfos();
        }else{
          setErreur(data.error || 'erreur lors de l\'enregistrelent'),
          setSucces('');
        }

        
      } catch (error) {
        console.log(`erreur sur la methoode Post : ${error} `)
        
      }
    }
  }


    useEffect(() => {
    const timers = [];

    if (champVide) {
      timers.push(setTimeout(() => setChampVide(''), 1000));
    }
    if (erreur) {
      timers.push(setTimeout(() => setErreur(''), 1000));
    }
    if (succes) {
      timers.push(setTimeout(() => setSucces(''), 1000));
    }

    return () => {
      // Nettoyer tous les timers si le composant se démonte ou si les valeurs changent
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [champVide, erreur, succes]);


    return(
        
        // enregistrement
        <View className='bg-white py-10 px-5 h-full flex   justify-center'>
            <View className='border-2 border-blue-500 rounded-md p-2'>
                <Text className='my-4 text-2xl font-bold text-gray-500 text-center'>Enregistrement</Text>
                
                {/* entrer votre nom */}
                <View className='my-2 relative'>
                    <Text   className='text-gray-700 font-semibold text-md'>Entrez votre nom</Text>
                    <View className=' relative '>
                        <TextInput  onFocus={() => setInconName(true)} onBlur={() => setInconName(false)} value={name} onChangeText={setName} className='border rounded-md py-2 px-7 focus:outline-blue-700 focus:border-blue-700' placeholder='entrez votre nom ' placeholderTextColor={iconName?"blue":"gray"}/>
                        <Ionicons color={iconName?"blue":"gray"} name="person-outline" size={20}  className='absolute top-1 left-1 ' />
                    </View>
                </View>

                {/* entrer votre numero */}
                <View className='my-2 relative'>
                    <Text  className='text-gray-700 font-semibold text-md'>Entrez votre numero</Text>
                    <View className=' relative'>
                        <TextInput keyboardType="phone-pad"  onFocus={() => setInconPhone(true)} onBlur={() => setInconPhone(false)}  value={phone} onChangeText={setPhone} className='border rounded-md py-2 px-7 focus:outline-blue-700 focus:border-blue-700 ' placeholder='entrez votre numero ' placeholderTextColor={iconPhone?"blue":"gray"}/>
                        <Ionicons color={iconPhone?"blue":"gray"} name="call-outline" size={20}  className='absolute top-1 left-1' />
                    </View>
                </View>

                {/* entrer votre code */}
                <View className='my-2 relative'>
                    <Text  className='text-gray-700 font-semibold text-md '>Entrez votre code</Text>
                    <View className=' relative'>
                        <TextInput onFocus={() => setInconCode(true)} onBlur={() => setInconCode(false)} value={code} onChangeText={setCode} className='border rounded-md py-2 px-7 focus:outline-blue-700 focus:border-blue-700' placeholder='entrez votre code ' placeholderTextColor={iconCode?"blue":"gray"}/>
                        <Ionicons color={iconCode?"blue":"gray"} name="key-outline" size={20}  className='absolute top-1 left-1' />
                    </View>
                </View>

                {/* entrer votre photo */}
                <View className='my-2  flex items-center'>
                    <View className='flex bg-blue-500 relative justify-center px-2 rounded-md p-1 my-2'>
                    <TouchableOpacity onPress={image} className=' my-2 flex ml-5'><Text  className='text-white  text-center font-bold text-md  '>Telecharger une photo</Text> </TouchableOpacity>
                    <Ionicons color={"white"} name="download-outline" size={20}  className='absolute left-1' />
                    </View>
                    <View className=' relative'>
                        {img  && <Image source={{uri:img}} className='rounded-full h-[100px] w-[100px] border border-gray-300 object-contain' />}
                    
                    </View>
                </View>
                <View className='flex items-center'>
                <TouchableOpacity onPress={SendData} className=' my-2'><Text  className='text-white  text-center font-bold text-md bg-blue-700 rounded-md px-5 py-2 w-[70%] '>Enregistre</Text> </TouchableOpacity>
                </View>
                {champVide && <Text className=' p-2 rounded-md bg-red-200 text-red-700 text-center font-semibold'>{champVide}</Text> }
                {erreur && <Text className=' p-2 rounded-md bg-red-200 text-red-700 text-center font-semibold'>{erreur}</Text> }
                {succes && <Text className=' p-2 rounded-md bg-green-200 text-green-700 text-center font-semibold'>{succes}</Text> }
            </View>
            <View className='flex items-center justify-center my-4'>
                <TouchableOpacity onPress={()=>navigation.navigate('affiche')}  className='bg-blue-700 p-4 rounded-md '>
                    <Text className='text-white font-bold text-md'>affiche</Text>
                </TouchableOpacity >
            </View>

        </View>

    )

};

export default  HomeScreen;