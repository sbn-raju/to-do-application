import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

type TaskType = {
  title: string;
  description: string;
  isComplete: boolean;
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export default function DetailsScreen() {
  const { taskId } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [task, setTask] = useState<TaskType>();

  const fetchTaskDetails = async () => {
    setIsLoading(true);

    try {
      const url = `https://api.freeapi.app/api/v1/todos/${taskId}`;
      const options = {
        method: "GET",
        headers: { accept: "application/json" },
      };

      const response = await fetch(url, options);
      const taskResponse = await response.json();
      console.log(taskResponse);
      if (taskResponse.success) {
        setTask(taskResponse.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const markTaskDone = async () => {
    setIsLoading(true);

    try {
      const url = `https://api.freeapi.app/api/v1/todos/toggle/status/${taskId}`;
      const options = {
        method: "PATCH",
        headers: { accept: "application/json" },
      };

      const response = await fetch(url, options);
      const taskResponse = await response.json();
      console.log(taskResponse);
      alert("Task is marked as done");
      router.back();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTaskDetails();
  }, []);

  if (isLoading) {
    return <Text>Loading Task Details....</Text>;
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Details Screen {taskId}</Text>
      <Text>Task Name: {task?.title}</Text>
      <Text>Task Description: {task?.description}</Text>

      <Pressable
        onPress={markTaskDone}
        style={{
          backgroundColor: "black",
          padding: 8,
          borderRadius: 4,
        }}
      >
        <Text
          style={{
            color: "white",
          }}
        >
          Mark As Done
        </Text>
      </Pressable>
    </View>
  );
}
