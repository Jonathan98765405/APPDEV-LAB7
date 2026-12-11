import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

export default function App() {
  // Step 1 & 2: TextInput state
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  // Step 3: Counter state
  const [count, setCount] = useState(0);
  // Step 5: Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Theme colors that change with the Switch
  const theme = {
    background: darkMode ? '#121212' : '#ffffff',
    text: darkMode ? '#f2f2f2' : '#222222',
    subtext: darkMode ? '#aaaaaa' : '#555555',
    inputBorder: darkMode ? '#555555' : '#bbbbbb',
    itemBg: darkMode ? '#1f1f1f' : '#f2f2f2',
  };

  // Step 6: Alert
  const showAlert = () => {
    Alert.alert('Hello!', 'You pressed the alert button.', [
      { text: 'OK', onPress: () => console.log('Alert closed') },
    ]);
  };

  // Everything above the list goes in the FlatList header
  const renderHeader = () => (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* Step 1: TextInput for name */}
      <Text style={[styles.label, { color: theme.subtext }]}>Your name</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.inputBorder }]}
        placeholder="Enter your name"
        placeholderTextColor={theme.subtext}
        value={name}
        onChangeText={setName}
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name || 'stranger'}!
      </Text>

      {/* Step 2: TextInput props */}
      <Text style={[styles.label, { color: theme.subtext }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.inputBorder }]}
        placeholder="e.g. 19"
        placeholderTextColor={theme.subtext}
        keyboardType="numeric"
        maxLength={3}
        value={age}
        onChangeText={setAge}
      />

      {/* Step 3: Counter with Button */}
      <Text style={[styles.label, { color: theme.subtext }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" color="#666666" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
        <Button title="+" color="#666666" onPress={() => setCount(count + 1)} />
      </View>

      {/* Step 4: Pressable with pressed-state style */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? '#888888' : '#333333' },
        ]}
      >
        {({ pressed }) => (
          <Text style={styles.pressableText}>
            {pressed ? 'Releasing resets...' : 'Reset counter (Pressable)'}
          </Text>
        )}
      </Pressable>

      {/* Step 5: Switch for Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Step 6: Alert button */}
      <Button title="Show Alert" color="#666666" onPress={showAlert} />

      <Text style={[styles.sectionTitle, { color: theme.text }]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <StatusBar style={darkMode ? 'light' : 'dark'} />
        {/* Step 7: FlatList with renderItem and keyExtractor */}
        <FlatList
          data={FOODS}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={[styles.item, { backgroundColor: theme.itemBg }]}>
              <Text style={{ color: theme.text }}>
                {index + 1}. {item.name}
              </Text>
            </View>
          )}
          ListHeaderComponent={renderHeader()}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 13, marginTop: 10, marginBottom: 4 },
  input: { borderWidth: 1, borderRadius: 6, padding: 10, fontSize: 16 },
  greeting: { fontSize: 20, fontWeight: 'bold', marginTop: 12 },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: { fontSize: 24, fontWeight: 'bold' },
  pressable: { marginTop: 16, padding: 12, borderRadius: 8, alignItems: 'center' },
  pressableText: { color: '#ffffff', fontWeight: 'bold' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
  },
  switchLabel: { fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  item: { padding: 12, borderRadius: 6, marginBottom: 8 },
});