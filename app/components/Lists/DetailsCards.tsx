import { router } from "expo-router";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

type TaskType = {
  title: string;
  description: string;
  isComplete: boolean;
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

type DetailsCardsProps = {
  tasks: TaskType[];
};

const DetailsCards = ({ tasks }: DetailsCardsProps) => {
  const renderItem = ({ item }: any) => {
    const formattedDate = new Date(item.createdAt).toDateString();

    return (
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/screens/taskDetails/[taskId]",
            params: { taskId: item._id },
          })
        }
      >
        <View style={styles.DetailsCardContainer}>
          <View style={styles.DetailsCardTaskContainer}>
            <View style={styles.TaskContainerHeader}>
              <Text style={styles.TaskTitle}>{item.title}</Text>
            </View>

            <View style={styles.TaskTimeStamp}>
              <View style={styles.TaskTimeStampContainer}>
                <Text>{formattedDate}</Text>
              </View>

              <View
                style={[
                  styles.TaskStatusChip,
                  {
                    backgroundColor: item.isComplete ? "#D4EDDA" : "#FFF3CD",
                  },
                ]}
              >
                <Text style={styles.TaskChipLabel}>
                  {item.isComplete ? "Done" : "Pending"}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <FlatList
      contentContainerStyle={{ paddingBottom: 50 }}
      data={tasks}
      keyExtractor={(item) => item._id}
      renderItem={renderItem}
    />
  );
};

export default DetailsCards;

const styles = StyleSheet.create({
  DetailsCardContainer: {
    padding: 8,
  },
  DetailsCardTaskContainer: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  TaskContainerHeader: {
    flexDirection: "row",
    marginBottom: 8,
  },
  TaskTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  TaskTimeStampContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  TaskTimeStamp: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  TaskStatusChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  TaskChipLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});
