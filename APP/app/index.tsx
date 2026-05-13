import { View, Text, StyleSheet, SafeAreaView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import MyButton from "../app-example/components/MyButton";

const Index = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Build beautiful mobile apps with a professional authentication flow.
          </Text>
        </View>
        <MyButton title="Continue" onPress={() => router.push("/login")} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  hero: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#64748B",
  },
});

export default Index;
