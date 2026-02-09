import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, Button, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={{padding:5}}>
      <ScrollView>
        <View style={{ flexDirection: '*' }}>

          <View style={{backgroundColor: "	#FF6633", padding: 5, borderRadius: 50, marginRight: 10 }}>
            <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/846/846423.png" }} style={{ width: 50, height: 50, borderRadius: 0 }} />
          </View>
          
        </View>

      <View style={{ backgroundColor: "skyblue"}}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", width:"100%",gap: 1, marginRight: 5, marginLeft: 5 }}>
          <Image source={{ uri: "https://down-th.img.susercontent.com/file/sg-11134201-81zu2-miztz1c9i1a8aa.webp" }} style={{ width: "50%", height: 200 }} />

        <Text>฿ 6,888.-</Text>

          <Text style={{ backgroundColor: "white"}}>
            Capcom Figure Builder Creator's Model Monster Hunter Entei Ryuu Nana Tekusukatori Approx H260 x W255 x D220mm PVC, ABS
          </Text>

          <TouchableOpacity style={{backgroundColor : 	"#FF6633", flex:1, padding:10, margin: 5}}>
                          <Text style={{textAlign : "center"}}>เพิ่มลงใน Cart</Text>
          </TouchableOpacity>

        </View>

      </View>

<View style={{ backgroundColor: "skyblue"}}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", width:"100%",gap: 1, marginRight: 5, marginLeft: 5 }}>
          <Image source={{ uri: "https://down-th.img.susercontent.com/file/sg-11134201-8261n-mjzb5srwho1wc1.webp" }} style={{ width: "50%", height: 200 }} />

        <Text>฿ 4,608.-</Text>

          <Text style={{ backgroundColor: "white"}}>
            【พร้อมส่ง】monster hunter model figure wilds rise world builderพร้อมสต็อก CFB CAPCOM CAPCOM Monster Hunter Banglong Figure
          </Text>

          <TouchableOpacity style={{backgroundColor : 	"#FF6633", flex:1, padding:10, margin: 5}}>
                          <Text style={{textAlign : "center"}}>เพิ่มลงใน Cart</Text>
          </TouchableOpacity>

        </View>

      </View>

<View style={{ backgroundColor: "skyblue"}}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", width:"100%",gap: 1, marginRight: 5, marginLeft: 5 }}>
          <Image source={{ uri: "https://down-th.img.susercontent.com/file/cn-11134207-820l4-mjimocx2dvr509.webp" }} style={{ width: "50%", height: 200 }} />

        <Text>฿ 8,696.-</Text>

          <Text style={{ backgroundColor: "white"}}>
            CAPCOM CFB Monster Hunter รูปปั้นคําสาปน้ําแข็งรูปมังกร OWEI
          </Text>

          <TouchableOpacity style={{backgroundColor : 	"#FF6633", flex:1, padding:10, margin: 5}}>
                          <Text style={{textAlign : "center"}}>เพิ่มลงใน Cart</Text>
          </TouchableOpacity>

        </View>

      </View>

      </ScrollView>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});