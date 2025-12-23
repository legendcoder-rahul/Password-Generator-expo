import { View, Text, FlatList } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SavePassword() {
  const [data, setData] = useState([]);

  const loadPasswords = async () => {
    const stored = await AsyncStorage.getItem("passwords");
    if (stored) {
      setData(JSON.parse(stored));
    } else {
      setData([]);
    }
  };

  // 🔥 THIS IS THE KEY PART
  useFocusEffect(
    useCallback(() => {
      loadPasswords();
    }, [])
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#000", padding: 16 }}>
        <Text style={{color:'white',fontSize:18,
            textAlign:'center', padding:5
        }}>Save Password</Text>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#222",
              padding: 12,
              borderRadius: 8,
              marginBottom: 10,
            }}
          >
            <Text style={{ color: "#fff" }}>{item.username}</Text>
            <Text style={{ color: "#aaa" }}>{item.password}</Text>
          </View>
        )}
      />
    </View>
  );
}
