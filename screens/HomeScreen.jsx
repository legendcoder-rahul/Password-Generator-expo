import Slider from "@react-native-community/slider";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function App() {
  const [value, setValue] = useState(8);
  const [upper, setUpper] = useState(false);
  const [lower, setLower] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [username, setUsername] = useState("");
  const [savedPasswords, setSavedPasswords] = useState([]);

  const Uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const Lowercase = "abcdefghijklmnopqrstuvwxyz";
  const Number = "1234567890";
  const Symbol = "@#$%^&*";

  const ganeratePassword = () => {
    let chars = "";

    if (upper) chars += Uppercase;
    if (lower) chars += Lowercase;
    if (numbers) chars += Number;
    if (symbols) chars += Symbol;

    if (chars.length === 0) {
      Alert.alert("Error", "Please select at least one option");
      return;
    }

    let result = "";
    for (let i = 0; i < value; i++) {
      const random = Math.floor(Math.random() * chars.length);
      result += chars[random];
    }
    setPassword(result);
  };

  const copyPassword = async () => {
    if (!password) return;
    await Clipboard.setStringAsync(password);
    Alert.alert("Copied", "Password copied to clipboard");
  };

  const savePassword = async () => {
  if (!username || !password) {
    Alert.alert("Error", "Username or password missing");
    return;
  }

  const stored = await AsyncStorage.getItem("passwords");
  const passwords = stored ? JSON.parse(stored) : [];

  passwords.push({ username, password });

  await AsyncStorage.setItem("passwords", JSON.stringify(passwords));

  setUsername("");
  setModalVisible(false);
  Alert.alert("Saved", "Password saved successfully");
};
  

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <Text style={styles.header}>Generate random password</Text>

      {/* Slider */}
      <View style={styles.sliderBox}>
        <Text style={styles.label}>Password length: {value}</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={8}
          step={1}
          value={value}
          onValueChange={setValue}
          minimumTrackTintColor="#1E88E5"
          maximumTrackTintColor="#444"
          thumbTintColor="#1E88E5"
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.left}>
          <Text style={styles.icon}>Aa</Text>
          <Text style={styles.label}>Uppercase letters</Text>
        </View>
        <Switch
          value={upper}
          onValueChange={setUpper}
          trackColor={{ false: "#555", true: "#1E88E5" }}
          thumbColor="#fff"
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.left}>
          <Text style={styles.icon}>Aa</Text>
          <Text style={styles.label}>Lowercase letters</Text>
        </View>
        <Switch
          value={lower}
          onValueChange={setLower}
          trackColor={{ false: "#555", true: "#1E88E5" }}
          thumbColor="#fff"
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.left}>
          <Text style={styles.icon}>123</Text>
          <Text style={styles.label}>Numbers</Text>
        </View>
        <Switch
          value={numbers}
          onValueChange={setNumbers}
          trackColor={{ false: "#555", true: "#1E88E5" }}
          thumbColor="#fff"
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.left}>
          <Text style={styles.icon}>!=</Text>
          <Text style={styles.label}>Symbols</Text>
        </View>
        <Switch
          value={symbols}
          onValueChange={setSymbols}
          trackColor={{ false: "#555", true: "#1E88E5" }}
          thumbColor="#fff"
        />
      </View>

      <View style={styles.passwordContainer}>
        <Text style={styles.passwordLabel}>Generated password:</Text>
        <View style={styles.passwordBox}>
          <Text style={styles.passwordText}>{password}</Text>

          <View style={{ flexDirection: "row", gap: 12 }}>
            <TouchableOpacity onPress={copyPassword}>
              <Text style={styles.copyText}>Copy</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Text style={styles.copyText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.new} onPress={ganeratePassword}>
        <Text
          style={{ color: "white", textAlign: "center", flex: 1, fontSize: 20 }}
        >
          Generate New
        </Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.title}>Save Password</Text>

            <TextInput
              placeholder="Enter username"
              value={username}
              onChangeText={setUsername}
              style={styles.input}
            />

            <View style={styles.row}>
              <TouchableOpacity onPress={savePassword}>
                <Text style={styles.btn}>Save</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.btn}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  new: {
    backgroundColor: "green",
    height: 50,
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    marginHorizontal: "auto",
    marginTop: 10,
  },
  header: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginVertical: 16,
  },

  sliderBox: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  slider: {
    height: 40,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    width: 32,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    color: "#1E88E5",
    marginRight: 12,
  },

  label: {
    color: "#fff",
    fontSize: 16,
  },
  passwordContainer: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  passwordLabel: {
    color: "#fff",
    margin: 10,
    fontSize: 18,
  },
  passwordBox: {
    backgroundColor: "#333",
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  passwordText: {
    color: "#fff",
    fontSize: 16,
    flex: 1,
  },
  copyText: {
    color: "#1E88E5",
    fontSize: 14,
    fontWeight: "600",
  },
  password: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 20,
  },

  saveBtn: {
    backgroundColor: "green",
    padding: 12,
    borderRadius: 6,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    backgroundColor: "#222",
    width: "85%",
    padding: 20,
    borderRadius: 10,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#333",
    color: "#fff",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  btn: {
    color: "#1E88E5",
    fontSize: 16,
  },
});
