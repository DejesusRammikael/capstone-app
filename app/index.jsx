import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import { useRouter } from "expo-router";

const Login = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login As</Text>

      <TouchableOpacity
        style={[styles.button1, styles.student]}
        onPress={() => router.push("/Studentlogin")}
      >
        <SimpleLineIcons
          name="graduation"
          size={25}
          color="white"
          style={styles.icon1}
        />
        <Text style={styles.buttonText}>STUDENT</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button2, styles.professor]}
        onPress={() => router.push("/Proflogin")}
      >
        <SimpleLineIcons
          name="book-open"
          size={25}
          color="white"
          style={styles.icon2}
        />
        <Text style={styles.buttonText}>PROFESSOR</Text>
      </TouchableOpacity>
    </View>
  );
};
export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
    marginBottom: 40,
  },
  button1: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 70,
    borderRadius: 50,
    marginTop: 16,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  button2: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 50,
    marginTop: 16,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  student: {
    backgroundColor: "#73B0D1",
  },
  professor: {
    backgroundColor: "#326191",
  },
  icon1: {
    marginRight: 5,
    position: "relative",
    left: -35,
  },
  icon2: {
    marginRight: 5,
    position: "relative",
    left: -25,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
