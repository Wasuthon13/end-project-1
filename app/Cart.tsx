import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { View,Button,Text,TextInput,StyleSheet,FlatList,TouchableOpacity } from 'react-native'

export default function fruit() {
    const [fruit, setFruit] = useState("")
    const [allFruit, setAllFruit] =useState<string[]>([])

    useEffect(() =>{ 
        loadFruit()
    },[])

    async function addFruit() {
        if (!fruit) return

        const newFruit = [...allFruit, fruit]
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit',JSON.stringify(newFruit))
        setFruit('')
    }

    async function loadFruit(){
        const data = await AsyncStorage.getItem('allFruit')
        setAllFruit(data ? JSON.parse(data) : [])
    }

    async function clearFruit(){
        await AsyncStorage.removeItem('allFruit')
        setAllFruit([])
    }

    async function removefruit(index : number){
        const newFruit = allFruit.filter((_,i) => i != index)
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
    }
    return (
        <View style={Styles.container}>
            <View style={{width:"80%",flexDirection:"row", marginTop: 20,alignItems:"center"}}>

                <TextInput style={Styles.input} value={fruit} placeholder='กรอกชื่อผลไม้' onChangeText={setFruit}/>

                <TouchableOpacity style={{backgroundColor : "green", flex:1, padding:10, margin: 5}} onPress={addFruit}>
                <Text style={{textAlign : "center"}}>เพิ่ม</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={clearFruit}>
                <Text>ล้างข้อมูล</Text>
            </TouchableOpacity>
            <FlatList 
                data={allFruit}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({item, index}) => (
                    <View style={{
                        flexDirection : 'row',
                        backgroundColor: 'skyblue',
                        padding : 15,
                        gap :10,
                        marginBottom:5,
                        alignItems : 'center'
                    }}>
                        <Text>
                          {index} - {item}
                        </Text>
                        <TouchableOpacity style={{
                          backgroundColor : 'red',
                          padding : 5
                        }}onPress={() => removefruit(index)}>
                            <Text style={{color:'wite'}}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}/>
        </View>
    )

}

const Styles = StyleSheet.create({
  input :{
    borderWidth :1,
    width:"80%"
  },
  textTintles : {
    fontSize : 18 ,
    fontWeight : "700"
  },
  container : {
    flex: 1,
    justifyContent : "center",
    alignItems : "center",
    gap: 10
  },
  button : {
    width : "70%",
    gap : 5
  }
})