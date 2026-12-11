import { useTasks } from "@/context/TaskContext";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar, DateData } from "react-native-calendars";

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

const formatDate = (date: string) => {
  if (!date) return "";

  return new Date(`${date}T12:00:00`).toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
};

export default function CalendarScreen() {
  // Original task context and navigation
  const { tasks } = useTasks();
  const router = useRouter();

  const [today, setToday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Use the local date instead of UTC
  useEffect(() => {
    const now = new Date();

    const localDate = `${now.getFullYear()}-${String(
      now.getMonth() + 1,
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    setToday(localDate);
    setSelectedDate(localDate);
  }, []);

  // Original selected-date filtering
  const selectedTasks = useMemo(
    () => tasks.filter((task) => task.dueDate === selectedDate),
    [tasks, selectedDate],
  );

  const completedCount = selectedTasks.filter((task) => task.completed).length;

  const pendingCount = selectedTasks.length - completedCount;

  // Upcoming incomplete tasks
  const upcomingTasks = useMemo(() => {
    if (!today) return [];

    return tasks
      .filter((task) => !task.completed && task.dueDate >= today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);
  }, [tasks, today]);

  // Original calendar marking logic, expanded
  // to support multiple priority indicators
  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};

    tasks.forEach((task) => {
      if (!task.dueDate) return;

      const color = task.completed
        ? "#94A3B8"
        : getPriorityColor(task.priority);

      if (!marks[task.dueDate]) {
        marks[task.dueDate] = { dots: [] };
      }

      const dots = marks[task.dueDate].dots;

      if (!dots.some((dot: any) => dot.color === color)) {
        dots.push({
          key: color,
          color,
          selectedDotColor: "#FFFFFF",
        });
      }
    });

    if (selectedDate) {
      marks[selectedDate] = {
        ...marks[selectedDate],
        selected: true,
        selectedColor: "#4169E1",
      };
    }

    return marks;
  }, [tasks, selectedDate]);

  // Original day selection
  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>STUDY PLANNER</Text>

        <Text style={styles.heading}>Study Calendar</Text>

        <Text style={styles.subtitle}>
          Plan ahead and stay on top of your deadlines.
        </Text>
      </View>

      {/* Overview */}
      <View style={styles.overviewCard}>
        <Text style={styles.overviewLabel}>YOUR STUDY SCHEDULE</Text>

        <Text style={styles.overviewNumber}>
          {tasks.filter((task) => !task.completed).length}
        </Text>

        <Text style={styles.overviewText}>
          Pending tasks across your schedule
        </Text>
      </View>

      {/* Original calendar component */}
      <View style={styles.calendarCard}>
        {selectedDate ? (
          <Calendar
            current={selectedDate}
            onDayPress={handleDayPress}
            markedDates={markedDates}
            markingType="multi-dot"
            enableSwipeMonths
            theme={{
              backgroundColor: "#FFFFFF",
              calendarBackground: "#FFFFFF",
              selectedDayBackgroundColor: "#4169E1",
              selectedDayTextColor: "#FFFFFF",
              todayTextColor: "#4169E1",
              dayTextColor: "#334155",
              arrowColor: "#4169E1",
              monthTextColor: "#0F172A",
              textMonthFontWeight: "bold",
              textMonthFontSize: 18,
              textDayFontSize: 14,
              textDayHeaderFontSize: 12,
            }}
          />
        ) : (
          <Text style={styles.emptyText}>Loading calendar...</Text>
        )}

        {/* Priority legend */}
        <View style={styles.legend}>
          {[
            { label: "High", color: "#DC2626" },
            { label: "Medium", color: "#D97706" },
            { label: "Low", color: "#16A34A" },
            { label: "Completed", color: "#94A3B8" },
          ].map((item) => (
            <View key={item.label} style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: item.color }]} />

              <Text style={styles.legendText}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Selected day */}
      <Text style={styles.sectionTitle}>Selected Day</Text>

      <View style={styles.dateCard}>
        <Text style={styles.dateLabel}>
          {selectedDate === today && today ? "TODAY" : "SELECTED DATE"}
        </Text>

        <Text style={styles.dateTitle}>{formatDate(selectedDate)}</Text>

        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{selectedTasks.length}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#D97706" }]}>
              {pendingCount}
            </Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#16A34A" }]}>
              {completedCount}
            </Text>
            <Text style={styles.summaryLabel}>Completed</Text>
          </View>
        </View>
      </View>

      {/* Original selected-day task list */}
      {selectedTasks.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>✓</Text>

          <Text style={styles.emptyTitle}>No tasks scheduled</Text>

          <Text style={styles.emptyText}>
            You have no deadlines on this date.
          </Text>
        </View>
      ) : (
        selectedTasks.map((task) => {
          const color = task.completed
            ? "#16A34A"
            : getPriorityColor(task.priority);

          return (
            <View
              key={task.id}
              style={[styles.taskCard, { borderLeftColor: color }]}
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

                <View style={[styles.badge, { backgroundColor: `${color}15` }]}>
                  <Text style={[styles.badgeText, { color }]}>
                    {task.completed ? "Completed" : task.priority}
                  </Text>
                </View>
              </View>

              <Text style={styles.info}>Due: {task.dueDate}</Text>

              <Text style={styles.info}>
                Status:{" "}
                {task.completed
                  ? "Completed"
                  : today && task.dueDate < today
                    ? "Overdue"
                    : "Pending"}
              </Text>

              {/* Original edit navigation */}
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
            </View>
          );
        })
      )}

      {/* Original add task navigation */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          router.push({
            pathname: "/add-task",
            params: { dueDate: selectedDate },
          })
        }
      >
        <Text style={styles.buttonText}>+ Add New Task</Text>
      </TouchableOpacity>

      {/* Upcoming deadlines */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>

        <Text style={styles.sectionCaption}>Next 5 tasks</Text>
      </View>

      {upcomingTasks.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>You're all caught up</Text>

          <Text style={styles.emptyText}>No upcoming deadlines scheduled.</Text>
        </View>
      ) : (
        upcomingTasks.map((task) => (
          <TouchableOpacity
            key={task.id}
            style={styles.upcomingCard}
            onPress={() =>
              router.push({
                pathname: "/edit-task",
                params: { id: task.id },
              })
            }
          >
            <View style={styles.upcomingDate}>
              <Text style={styles.monthText}>
                {new Date(`${task.dueDate}T12:00:00`).toLocaleDateString(
                  "en-CA",
                  {
                    month: "short",
                  },
                )}
              </Text>

              <Text style={styles.dayText}>{task.dueDate.split("-")[2]}</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.course}>{task.course}</Text>

              <Text style={styles.upcomingTitle}>{task.title}</Text>

              <Text
                style={[
                  styles.badgeText,
                  {
                    color: getPriorityColor(task.priority),
                  },
                ]}
              >
                {task.priority} priority
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))
      )}

      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => router.push("/(tabs)")}
      >
        <Text style={styles.homeText}>← Back to Dashboard</Text>
      </TouchableOpacity>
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
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0F172A",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 6,
  },
  overviewCard: {
    backgroundColor: "#1E3A8A",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  overviewLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    color: "#BFDBFE",
  },
  overviewNumber: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginVertical: 8,
  },
  overviewText: {
    fontSize: 13,
    color: "#DBEAFE",
  },
  calendarCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 24,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingTop: 16,
    marginTop: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: "#64748B",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 14,
  },
  dateCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  dateLabel: {
    color: "#4169E1",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  dateTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 10,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  summaryNumber: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4169E1",
  },
  summaryLabel: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginBottom: 14,
  },
  emptyIcon: {
    fontSize: 28,
    color: "#4169E1",
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0F172A",
  },
  emptyText: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderLeftWidth: 4,
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  course: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748B",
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
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  info: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 10,
  },
  editButton: {
    backgroundColor: "#EEF2FF",
    padding: 12,
    borderRadius: 9,
    marginTop: 16,
    alignItems: "center",
  },
  editText: {
    color: "#4338CA",
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#4169E1",
    padding: 16,
    borderRadius: 12,
    marginTop: 6,
    marginBottom: 28,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 4,
  },
  sectionCaption: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 14,
  },
  upcomingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    gap: 14,
  },
  upcomingDate: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    padding: 12,
    minWidth: 58,
    alignItems: "center",
  },
  monthText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4169E1",
    textTransform: "uppercase",
  },
  dayText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E3A8A",
  },
  upcomingTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0F172A",
    marginVertical: 5,
  },
  arrow: {
    fontSize: 26,
    color: "#94A3B8",
  },
  homeButton: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  homeText: {
    color: "#4169E1",
    fontWeight: "600",
  },
});
