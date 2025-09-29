import {Text,View,Image,ScrollView } from 'react-native';
import {useState,useEffect} from 'react'
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import '../global.css';


import QRCode from 'react-native-qrcode-svg';

const Affiche =()=>{
   const [data,setData]=useState([])



  // get the data for display
  const getInfos = async () => {
    try {
      const res = await fetch('http://192.168.100.130:5000/clients/list');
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
  }, [data]);
  return(
    <ScrollView className=''>
      <View className=' h-full py-2 px-2  flex items-center '>
          <Text className='text-2xl font-bold  mt-10 mb-5 '> liste des enregistrements </Text> 

          {data.map((donne,index)=>
            <View key={donne.id} className=' bg-white border rounded-lg border-blue-700 flex-row py-5 px-2 w-full mx-5 my-1 justify-between '>
              <Image source={{ uri: `http://192.168.100.130:5000/stockImg/${donne.photo}` }}   className='h-[50] w-[50] rounded-full'  ></Image>
              <View className='mx-2'>
                <Text className='my-1 text-sm font-semibold'>{`nom : ${donne.nom}`}</Text>
                <Text className='my-1 text-sm font-semibold'>{`téléphone : ${donne.telephone}`}</Text>
              </View>
              <View >
                <QRCode
              value={donne.code}
              size={50}
            />
              </View>
              

            </View>
          )}
        </View>
    </ScrollView>
  )

}
export default Affiche;