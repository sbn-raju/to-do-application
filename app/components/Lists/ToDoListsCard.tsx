import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import DetailsCards from "./DetailsCards";

const ToDoListsCard = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [list, setList] = useState([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);

  const fetchToDoLists = async () => {
    setIsLoading(true);
    console.log("Hello");

    const url = "https://api.freeapi.app/api/v1/todos?query=&complete=false";
    const options = { method: "GET", headers: { accept: "application/json" } };

    try {
      const response = await fetch(url, options);
      const finalData = await response.json();

      if (finalData.success) {
        if (finalData.data.length === 0) {
          setIsEmpty(true);
        } else {
          console.log(finalData.data);
          setList(finalData.data);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchToDoLists();
    }, []),
  );

  if (isLoading) {
    return <Text>Loading Tasks...</Text>;
  }

  return (
    <View style={styles.ListContainer}>
      <View style={styles.ListHeaderContainer}>
        <Text style={styles.ListTitle}>To Dos</Text>
        <Pressable
          onPress={() => router.push("/screens/createTask/CreateTask")}
          style={styles.CreateButton}
        >
          <Text style={styles.CreateButtonLable}>Create ToDo</Text>
        </Pressable>
      </View>
      <View>
        <DetailsCards tasks={list} />
      </View>
    </View>
  );
};

export default ToDoListsCard;

const styles = StyleSheet.create({
  ListContainer: {
    padding: 12,
  },
  ListHeaderContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 4,
  },
  CreateButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  CreateButtonLable: {
    color: "white",
  },
  ListTitle: {
    marginBottom: 12,
    fontSize: 18,
    fontWeight: "900",
  },
});
