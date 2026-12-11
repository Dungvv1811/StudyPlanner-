import { useTasks } from "@/context/TaskContext";
import { confirmDelete } from "@/utils/confirmDelete";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type TaskFilter = "All" | "Pending" | "Completed" | "Overdue";

export default function HomeScreen() {
  // Original task context and navigation
  const { tasks, deleteTask, toggleTask, loading } = useTasks();
  const router = useRouter();

  const [filter, setFilter] = useState<TaskFilter>("All");

  // Calculate the local date after the component mounts
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const today = now
    ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        "0",
      )}-${String(now.getDate()).padStart(2, "0")}`
    : "";

  // Dashboard statistics
  const completedCount = tasks.filter((task) => task.completed).length;

  const pendingCount = tasks.length - completedCount;

  const overdueCount = tasks.filter(
    (task) => !task.completed && task.dueDate < today,
  ).length;

  const dueTodayCount = tasks.filter(
    (task) => !task.completed && task.dueDate === today,
  ).length;

  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  // Original sorting logic, optimized using useMemo
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      // Incomplete tasks appear first
      if (a.completed !== b.completed) {
        return Number(a.completed) - Number(b.completed);
      }

      // Earliest due date appears first
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [tasks]);

  // Filter tasks based on selected category
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "Pending":
        return sortedTasks.filter((task) => !task.completed);

      case "Completed":
        return sortedTasks.filter((task) => task.completed);

      case "Overdue":
        return sortedTasks.filter(
          (task) => !task.completed && task.dueDate < today,
        );

      default:
        return sortedTasks;
    }
  }, [sortedTasks, filter, today]);

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "#DC2626";
      case "medium":
        return "#D97706";
      case "low":
        return "#16A34A";
      default:
        return "#64748B";
    }
  };

  const filters: TaskFilter[] = ["All", "Pending", "Completed", "Overdue"];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>STUDY PLANNER</Text>

        <Text style={styles.greeting}>Hello, Student!</Text>

        <Text style={styles.subtitle}>Let's organize your study today.</Text>

        <Text style={styles.date}>
          {now
            ? now.toLocaleDateString("en-CA", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })
            : ""}
        </Text>
      </View>

      {/* Progress overview */}
      <View style={styles.progressCard}>
        <Text style={styles.progressLabel}>YOUR STUDY PROGRESS</Text>

        <View style={styles.progressHeader}>
          <Text style={styles.progressNumber}>{progress}%</Text>

          <Text style={styles.progressDescription}>
            {completedCount} of {tasks.length} tasks completed
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <Text style={styles.progressMessage}>
          {tasks.length === 0
            ? "Add your first task to get started."
            : progress === 100
              ? "Great work! You're all caught up."
              : "Stay consistent and keep working toward your goals."}
        </Text>
      </View>

      {/* Dashboard statistics */}
      <View style={styles.summary}>
        <TouchableOpacity
          style={styles.summaryCard}
          onPress={() => setFilter("All")}
        >
          <Text style={styles.cardLabel}>Total Tasks</Text>
          <Text style={styles.number}>{tasks.length}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.summaryCard}
          onPress={() => setFilter("Pending")}
        >
          <Text style={styles.cardLabel}>Pending</Text>

          <Text style={[styles.number, { color: "#D97706" }]}>
            {pendingCount}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summary}>
        <TouchableOpacity
          style={styles.summaryCard}
          onPress={() => router.push("/(tabs)/completed")}
        >
          <Text style={styles.cardLabel}>Completed</Text>

          <Text style={[styles.number, { color: "#16A34A" }]}>
            {completedCount}
          </Text>

          <Text style={styles.smallLink}>View completed →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.summaryCard}
          onPress={() => setFilter("Overdue")}
        >
          <Text style={styles.cardLabel}>Overdue</Text>

          <Text style={[styles.number, { color: "#DC2626" }]}>
            {overdueCount}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Today's deadlines */}
      <View style={styles.todayCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.todayTitle}>Today's deadlines</Text>

          <Text style={styles.todayText}>
            {dueTodayCount === 0
              ? "You have no pending tasks due today."
              : `You have ${dueTodayCount} task${
                  dueTodayCount === 1 ? "" : "s"
                } due today.`}
          </Text>
        </View>

        <Text style={styles.todayNumber}>{dueTodayCount}</Text>
      </View>

      {/* Task section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your Tasks</Text>

        <Text style={styles.taskCount}>{pendingCount} remaining</Text>
      </View>

      {/* Original add task navigation */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-task")}
      >
        <Text style={styles.buttonText}>+ Add New Task</Text>
      </TouchableOpacity>

      {/* Task filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterContainer}
      >
        {filters.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.filterButton,
              filter === item && styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === item && styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Task list */}
      {loading ? (
        <Text style={styles.emptyText}>Loading tasks...</Text>
      ) : filteredTasks.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>✓</Text>

          <Text style={styles.emptyTitle}>
            {tasks.length === 0
              ? "No tasks yet"
              : `No ${filter.toLowerCase()} tasks`}
          </Text>

          <Text style={styles.emptyText}>
            {tasks.length === 0
              ? "Add your first assignment or study task to get organized."
              : "There are no tasks matching this filter."}
          </Text>
        </View>
      ) : (
        filteredTasks.map((task) => {
          const priorityColor = getPriorityColor(task.priority);

          const isOverdue = !task.completed && task.dueDate < today;

          const isDueToday = !task.completed && task.dueDate === today;

          return (
            <View
              key={task.id}
              style={[
                styles.taskCard,
                {
                  borderLeftColor: task.completed ? "#16A34A" : priorityColor,
                },
              ]}
            >
              <View style={styles.taskHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.course}>{task.course}</Text>

                  <Text
                    style={[
                      styles.taskTitle,
                      task.completed && styles.completedTitle,
                    ]}
                  >
                    {task.title}
                  </Text>
                </View>

                <View
                  style={[
                    styles.priorityBadge,
                    { backgroundColor: `${priorityColor}15` },
                  ]}
                >
                  <Text style={[styles.priorityText, { color: priorityColor }]}>
                    {task.priority}
                  </Text>
                </View>
              </View>

              <Text style={styles.time}>Due: {task.dueDate}</Text>

              {isOverdue && <Text style={styles.overdueText}>Overdue</Text>}

              {isDueToday && <Text style={styles.dueTodayText}>Due today</Text>}

              {/* Original task completion functionality */}
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  {
                    backgroundColor: task.completed ? "#DCFCE7" : "#EEF2FF",
                  },
                ]}
                onPress={() => toggleTask(task.id)}
              >
                <Text
                  style={{
                    fontWeight: "600",
                    color: task.completed ? "#15803D" : "#4338CA",
                  }}
                >
                  {task.completed ? "Completed ✓ · Undo" : "Mark as Completed"}
                </Text>
              </TouchableOpacity>

              {/* Original edit and delete functionality */}
              <View style={styles.actionContainer}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    router.push({
                      pathname: "/edit-task",
                      params: { id: task.id },
                    })
                  }
                >
                  <Text style={styles.editText}>Edit Task</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => confirmDelete(() => deleteTask(task.id))}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })
      )}

      {/* Calendar navigation */}
      <TouchableOpacity
        style={styles.calendarButton}
        onPress={() => router.push("/(tabs)/calendar")}
      >
        <Text style={styles.calendarText}>View Study Calendar →</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Stay organized. Stay consistent.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    marginTop: 24,
    marginBottom: 24,
  },
  brand: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#4169E1",
    marginBottom: 12,
  },
  greeting: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0F172A",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 6,
  },
  date: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
    marginTop: 12,
  },
  progressCard: {
    backgroundColor: "#1E3A8A",
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
  },
  progressLabel: {
    color: "#BFDBFE",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    marginVertical: 12,
  },
  progressNumber: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  progressDescription: {
    color: "#DBEAFE",
    fontSize: 13,
    flex: 1,
  },
  progressTrack: {
    height: 10,
    borderRadius: 10,
    backgroundColor: "#3456A4",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#60A5FA",
    borderRadius: 10,
  },
  progressMessage: {
    color: "#DBEAFE",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 14,
  },
  summary: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  number: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4169E1",
    marginTop: 8,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: "#64748B",
  },
  smallLink: {
    fontSize: 11,
    color: "#15803D",
    marginTop: 6,
  },
  todayCard: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    borderRadius: 16,
    padding: 18,
    marginTop: 8,
    marginBottom: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  todayTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E40AF",
  },
  todayText: {
    fontSize: 13,
    color: "#475569",
    marginTop: 6,
  },
  todayNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4169E1",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0F172A",
  },
  taskCount: {
    fontSize: 12,
    color: "#64748B",
  },
  addButton: {
    backgroundColor: "#4169E1",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 18,
  },
  filterButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  activeFilter: {
    backgroundColor: "#4169E1",
    borderColor: "#4169E1",
  },
  filterText: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderLeftWidth: 4,
  },
  taskHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 5,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },
  course: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748B",
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: "700",
  },
  time: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 12,
  },
  overdueText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#DC2626",
    marginTop: 6,
  },
  dueTodayText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#D97706",
    marginTop: 6,
  },
  toggleButton: {
    padding: 12,
    borderRadius: 9,
    marginTop: 16,
    alignItems: "center",
  },
  actionContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  editText: {
    color: "#334155",
    fontWeight: "600",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FEF2F2",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteText: {
    color: "#DC2626",
    fontWeight: "600",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 32,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyIcon: {
    fontSize: 32,
    color: "#4169E1",
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
  },
  emptyText: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 21,
  },
  calendarButton: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  calendarText: {
    color: "#4169E1",
    fontWeight: "600",
  },
  footer: {
    color: "#94A3B8",
    fontSize: 12,
    textAlign: "center",
    marginTop: 28,
  },
});
