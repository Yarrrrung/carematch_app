
import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

// CARE MATCH 화면 파일 연결
import LoginScreen from './LoginScreen';
import GuardianHome from './GuardianHome';
import CaregiverHome from './CaregiverHome';

export default function App() {
  // 로그인 전에는 null
  // 보호자는 guardian
  // 간병인은 caregiver
  const [userMode, setUserMode] = useState(null);

  // 로그인 성공 시 선택한 역할로 이동
  const handleLogin = (mode) => {
    setUserMode(mode);
  };

  // 로그아웃하면 로그인 화면으로 이동
  const handleLogout = () => {
    setUserMode(null);
  };

  // 로그인 전 화면
  if (!userMode) {
    return (
      <LoginScreen
        onLogin={handleLogin}
      />
    );
  }

  // 보호자 홈 화면
  if (userMode === 'guardian') {
    return (
      <GuardianHome
        onLogout={handleLogout}
      />
    );
  }

  // 간병인 홈 화면
  if (userMode === 'caregiver') {
    return (
      <CaregiverHome
        onLogout={handleLogout}
      />
    );
  }

  // 예외 상황
  return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color="#18885B" />
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
