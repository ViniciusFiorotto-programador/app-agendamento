import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function ScheduleScreen() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // MOCK DE DADOS (visual apenas)
  const scheduleData = [
    {
      date: "10/03/2025",
      times: ["09:00", "10:30", "14:00", "16:00"],
    },
    {
      date: "11/03/2025",
      times: ["08:00", "11:00", "15:30"],
    },
    {
      date: "12/03/2025",
      times: ["09:00", "13:00", "17:00"],
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agendar Aula</Text>

      <FlatList
        data={scheduleData}
        keyExtractor={(item) => item.date}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.dateCard}>
            <Text style={styles.dateText}>{item.date}</Text>

            <View style={styles.timesRow}>
              {item.times.map((time) => {
                const isSelected =
                  selectedDate === item.date &&
                  selectedTime === time;

                return (
                  <TouchableOpacity
                    key={time}
                    style={[
                      styles.timeBox,
                      isSelected && styles.timeSelected,
                    ]}
                    onPress={() => {
                      setSelectedDate(item.date);
                      setSelectedTime(time);
                    }}
                  >
                    <Text
                      style={[
                        styles.timeText,
                        isSelected && styles.timeTextSelected,
                      ]}
                    >
                      {time}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      />

      {selectedDate && selectedTime && (
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmText}>
            Confirmar {selectedDate} às {selectedTime}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  dateCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    elevation: 2,
  },
  dateText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  timesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  timeBox: {
    borderWidth: 1,
    borderColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  timeSelected: {
    backgroundColor: "#007bff",
  },
  timeText: {
    color: "#007bff",
    fontWeight: "bold",
  },
  timeTextSelected: {
    color: "#fff",
  },
  confirmButton: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
