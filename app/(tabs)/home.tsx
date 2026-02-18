import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import MainCard from "../components/HeroSection/MainCard";
import ToDoListsCard from "../components/Lists/ToDoListsCard";

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <MainCard />
      <View style={{ flex: 1 }}>
        <ToDoListsCard />
      </View>
    </SafeAreaView>
  );
}
