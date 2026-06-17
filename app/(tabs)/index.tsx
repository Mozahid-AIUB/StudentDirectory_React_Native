import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import StudentItem from "@/components/student-item";
import { Student, STUDENTS } from "@/data/students";
import SearchBar from "@/components/search-bar";
import StudentDetail from "@/components/student-detail";
import DepartmentFilter from "@/components/department-filter";
import { useState } from "react";

const DEPARTMENTS = ["All", ...Array.from(new Set(STUDENTS.map((s) => s.department)))];

export default function HomeScreen() {
  const [query, setQuery] = useState<string>("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("All");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const handleSelect = (student: Student) => {
    setSelectedStudent((prev) => (prev?.id === student.id ? null : student));
  };

  const filtered = STUDENTS.filter((s) => {
    const matchesQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase());
    const matchesDepartment = departmentFilter === "All" || s.department === departmentFilter;
    return matchesQuery && matchesDepartment;
  });

  const sorted = [...filtered].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  return (
    <FlatList
      style={styles.container}
      data={sorted}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <StudentItem
          student={item}
          onPress={handleSelect}
          isSelected={selectedStudent?.id === item.id}
        />
      )}
      ListHeaderComponent={
        <View>
          <View style={styles.titleBar}>
            <Text style={styles.title}>Student Directory</Text>
            <TouchableOpacity
              style={styles.sortButton}
              onPress={() => setSortAsc((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Text style={styles.sortText}>{sortAsc ? "A → Z" : "Z → A"}</Text>
            </TouchableOpacity>
          </View>

          <DepartmentFilter
            options={DEPARTMENTS}
            selected={departmentFilter}
            onSelect={setDepartmentFilter}
          />

          <SearchBar value={query} onChangeText={setQuery} />

          <View style={styles.summary}>
            <Text style={styles.summaryText}>
              Showing {sorted.length} of {STUDENTS.length} students
            </Text>
          </View>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No students match &quot;{query}&quot;</Text>
        </View>
      }
      ListFooterComponent={
        selectedStudent ? <StudentDetail student={selectedStudent} /> : null
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },
  titleBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#0D1F4E",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#1E3A8A",
  },
  sortText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#CCFBF1",
  },
  summary: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  summaryText: {
    fontSize: 12,
    color: "#64748B",
  },
  empty: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#94A3B8",
  },
});
