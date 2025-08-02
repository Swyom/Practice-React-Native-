import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Text, View, Button, Alert, ScrollView } from 'react-native';
import CollData from './components/CollData';
import UserData from './components/UserData';

const Veg = () => {
  return (
    <View>
      <Text style={{ fontSize: 30, paddingTop: 20, margin: 20 }}>I am a Super Hero</Text>
      <View style={{ margin: 20, padding: 20 }}>
        <Button title='Click me' color='green' onPress={() => Alert.alert("Button Pressed")} />
      </View>
    </View>
  );
};

const State = () => {
  return (
    <View>
      <Text style={{ fontSize: 30, paddingTop: 20, margin: 20, color: 'blue' }}>
        State in React Native is used to manage dynamic data that can change over time.
        It allows components to re-render when the state changes, ensuring the UI reflects the current data.
      </Text>
    </View>
  );
};

const UserState = () => {
  const [user, setName] = useState("Swyom");

  function testName(){
    setName("P Swyom Sanjog ");
  
  }

  function useName(){
    setName("Swyom");
  
  }

  return (
    <View>
      <Text style={{ fontSize: 30 , padding:20,}}>{user}</Text>
      <Button title='Change' onPress={testName} />
      <Button title='Reverse' onPress={useName}  />
    </View>
  );
};

const App = () => {
  return (
    <ScrollView>
      <Text style={{ fontSize: 30, marginTop: 30, padding: 10 }}>Components</Text>
      <UserData />
      <CollData />
      <Veg />
      <State />
      <UserState />  
    </ScrollView>
  );
};

export default App;
