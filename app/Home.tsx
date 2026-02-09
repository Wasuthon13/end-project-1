import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={{padding:5}}>
      <ScrollView>
        <View style={{ flexDirection: 'row' }}>
          <View style={{}}>
            <Image source={{ uri: "https://cdn.kiranico.net/file/kiranico/mhworld-web/mhw/icon/em113_ID.png" }} style={{ width: 100, height: 100, borderRadius: 50 }} />
          </View>
          <View style={{ gap: 5 }}>
            <Text style={{ fontSize: 20, fontWeight: 500 }}>Wasuthorn Tammasut</Text>
            <Text style={{ fontWeight: 400 }}>12  post 100 follower 20 following</Text>
            <Text>!!! GROOOO !!!</Text>
            <Text style={{ fontWeight: 500, color: "#b5282f" }}>#co9e</Text>
          </View>
        </View>
        <ScrollView horizontal={true}>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/a/a9/MHW_Anjanath_Icon.png/revision/latest/scale-to-width-down/119?cb=20190826171444" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Anjanath</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/c/cb/MHW_Kirin_Icon.png/revision/latest/scale-to-width-down/120?cb=20190826171504" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Kirin</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center'}}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/8/83/MHW_Kulu-Ya-Ku_Icon.png/revision/latest/scale-to-width-down/111?cb=20190826171505" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Kulu-Ya-Ku</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/b/b1/MHW_Kushala_Daora_Icon.png/revision/latest/scale-to-width-down/120?cb=20190826171404" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text> Kusha</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/9/90/MHW_Tobi-Kadachi_Icon.png/revision/latest/scale-to-width-down/120?cb=20190826171429" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Tobi-Kadachi</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/d/da/MHWI_Nargacuga_Icon.png/revision/latest/scale-to-width-down/120?cb=20190826172421" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Nagacuger</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/6/65/MHWI_Yian_Garuga_Icon.png/revision/latest/scale-to-width-down/117?cb=20190904175007" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Yian-Garuga</Text>
          </View>
          <View style={{ margin: 10, alignItems: 'center' }}>
            <Image source={{ uri: "https://static.wikia.nocookie.net/monsterhunterworld_gamepedia_en/images/7/71/MHWI_Zinogre_Icon.png/revision/latest/scale-to-width-down/120?cb=20190904143725" }} style={{ width: 60, height: 60, borderRadius: 50 }} />
            <Text>Zinogre</Text>
          </View>
        </ScrollView>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 3, marginRight: 5, marginLeft: 5 }}>
          <Image source={{ uri: "https://monsterhunterwiki.org/images/thumb/f/ff/MHWI-Odogaron_Beta_Armor_Male_Render.png/155px-MHWI-Odogaron_Beta_Armor_Male_Render.png.webp" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9YYadvE8EWDLdO7vvJc_f3sePuECEjiv2jw&s" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://assetsio.gnwcdn.com/monster-hunter-wilds-guardian-ebony-odogaron.jpg?width=1200&height=900&fit=crop&quality=100&format=png&enable=upscale&auto=webp" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://letsdiscoverthingsthataregood.wordpress.com/wp-content/uploads/2021/02/monster-hunter-frontier-interview-genki-sunao-teruki-miyashita.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://gamingbolt.com/wp-content/uploads/2025/02/Monster-Hunter-Disufiroa-768x580.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_d6d46d5b7da8fdb169e7c3638bc9fc51f125d1df.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_aff17cfc43fdd2cd45dc7268ca670ca19f4437ed.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_e2271fadb6b33992079e6edda6b391c57ef9c559.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_7e951aee25e8b7755068d45b76574ac1c68aef9f.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_c811e0609b84fbb2bcfe4364cb429459121bc9d3.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_4eb8eb8bfcea7b4b6278b7174875b979a855c351.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
          <Image source={{ uri: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1836450/ss_40fd821fbf84de9f4967bc7eb6e9d6b8e2e40764.600x338.jpg" }} style={{ width: "32%", height: 200 }} />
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