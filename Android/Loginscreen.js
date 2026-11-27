import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';

export default function LoginScreen({ onLogin }) {
  const [userMode, setUserMode] = useState('guardian');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const isGuardian = userMode === 'guardian';

  const colors = {
    background: isGuardian ? '#FCE8F0' : '#E8F7EF',
    primary: isGuardian ? '#D95791' : '#18885B',
    dark: isGuardian ? '#C23D78' : '#126B49',
    white: '#FFFFFF',
    text: '#333333',
    gray: '#888888',
    input: isGuardian ? '#FFF7FA' : '#F5FBF7',
  };

  const formatPhoneNumber = (value) => {
    const numbers = value.replace(/\D/g, '').slice(0, 11);

    if (numbers.length <= 3) return numbers;

    if (numbers.length <= 7) {
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    }

    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7)}`;
  };

  const handleLogin = () => {
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanPhone.length < 10) {
      Alert.alert('확인', '휴대전화 번호를 입력해 주세요.');
      return;
    }

    if (!password.trim()) {
      Alert.alert('확인', '비밀번호를 입력해 주세요.');
      return;
    }

    if (onLogin) {
      onLogin(userMode);
    }
  };

  const handleUnavailable = (feature) => {
    Alert.alert(
      '안내',
      `${feature} 기능은 다음 개발 단계에서 연결합니다.`
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* 로고 */}
          <View style={styles.logoArea}>
            <Text
              style={[
                styles.logoIcon,
                { color: colors.primary },
              ]}
            >
              👥
            </Text>

            <Text
              style={[
                styles.logo,
                { color: colors.primary },
              ]}
            >
              CARE MATCH
            </Text>

            <Text style={styles.logoSub}>
              사람과 사람을 연결하는 따뜻한 케어
            </Text>
          </View>

          {/* 환영 문구 */}
          <View style={styles.welcomeArea}>
            <Text style={styles.welcomeTitle}>
              안녕하세요!
            </Text>

            <Text style={styles.welcomeSub}>
              CARE MATCH에 오신 것을 환영합니다.
            </Text>
          </View>

          {/* 이용자 모드 선택 */}
          <View style={styles.modeArea}>
            <Text style={styles.sectionTitle}>
              이용하실 서비스를 선택해 주세요.
            </Text>

            <View style={styles.modeRow}>
              {/* 보호자 */}
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.modeButton,
                  {
                    backgroundColor: isGuardian
                      ? '#D95791'
                      : '#FFFFFF',
                    borderColor: '#D95791',
                  },
                ]}
                onPress={() => setUserMode('guardian')}
              >
                <Text style={styles.modeIcon}>
                  👨‍👩‍👧
                </Text>

                <Text
                  style={[
                    styles.modeText,
                    {
                      color: isGuardian
                        ? '#FFFFFF'
                        : '#C23D78',
                    },
                  ]}
                >
                  보호자
                </Text>

                <Text
                  style={[
                    styles.modeDescription,
                    {
                      color: isGuardian
                        ? '#FFFFFF'
                        : '#C23D78',
                    },
                  ]}
                >
                  간병 서비스를 이용합니다
                </Text>
              </TouchableOpacity>

              {/* 간병인 */}
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.modeButton,
                  {
                    backgroundColor: !isGuardian
                      ? '#18885B'
                      : '#FFFFFF',
                    borderColor: '#18885B',
                  },
                ]}
                onPress={() => setUserMode('caregiver')}
              >
                <Text style={styles.modeIcon}>
                  🧑‍⚕️
                </Text>

                <Text
                  style={[
                    styles.modeText,
                    {
                      color: !isGuardian
                        ? '#FFFFFF'
                        : '#18885B',
                    },
                  ]}
                >
                  간병인
                </Text>

                <Text
                  style={[
                    styles.modeDescription,
                    {
                      color: !isGuardian
                        ? '#FFFFFF'
                        : '#18885B',
                    },
                  ]}
                >
                  간병 서비스를 제공합니다
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 로그인 카드 */}
          <View
            style={[
              styles.loginCard,
              { borderColor: colors.primary },
            ]}
          >
            <Text style={styles.loginTitle}>
              로그인
            </Text>

            {/* 휴대전화 번호 */}
            <Text style={styles.inputLabel}>
              휴대전화 번호
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.input,
                  borderColor: colors.primary,
                },
              ]}
              placeholder="010-0000-0000"
              placeholderTextColor="#AAAAAA"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(value) =>
                setPhone(formatPhoneNumber(value))
              }
              maxLength={13}
              accessibilityLabel="휴대전화 번호"
            />

            {/* 비밀번호 */}
            <Text style={styles.inputLabel}>
              비밀번호
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.input,
                  borderColor: colors.primary,
                },
              ]}
              placeholder="비밀번호를 입력해 주세요."
              placeholderTextColor="#AAAAAA"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              accessibilityLabel="비밀번호"
            />

            {/* 로그인 버튼 */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.loginButton,
                { backgroundColor: colors.primary },
              ]}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>
                로그인
              </Text>
            </TouchableOpacity>

            {/* 아이디 / 비밀번호 찾기 */}
            <View style={styles.linkRow}>
              <TouchableOpacity
                onPress={() =>
                  handleUnavailable('아이디 찾기')
                }
              >
                <Text
                  style={[
                    styles.linkText,
                    { color: colors.dark },
                  ]}
                >
                  아이디 찾기
                </Text>
              </TouchableOpacity>

              <Text style={styles.linkDivider}>
                |
              </Text>

              <TouchableOpacity
                onPress={() =>
                  handleUnavailable('비밀번호 찾기')
                }
              >
                <Text
                  style={[
                    styles.linkText,
                    { color: colors.dark },
                  ]}
                >
                  비밀번호 찾기
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 회원가입 */}
          <View style={styles.signupArea}>
            <Text style={styles.signupText}>
              아직 회원이 아니신가요?
            </Text>

            <TouchableOpacity
              onPress={() =>
                handleUnavailable('회원가입')
              }
            >
              <Text
                style={[
                  styles.signupButton,
                  { color: colors.dark },
                ]}
              >
                회원가입
              </Text>
            </TouchableOpacity>
          </View>

          {/* 하단 문구 */}
          <Text style={styles.footer}>
            CARE MATCH · 함께하는 따뜻한 돌봄
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 30,
    justifyContent: 'center',
  },

  logoArea: {
    alignItems: 'center',
    marginBottom: 26,
  },

  logoIcon: {
    fontSize: 42,
    marginBottom: 5,
  },

  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  logoSub: {
    color: '#777777',
    fontSize: 14,
    marginTop: 9,
  },

  welcomeArea: {
    marginBottom: 22,
  },

  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
  },

  welcomeSub: {
    fontSize: 16,
    color: '#666666',
    marginTop: 7,
  },

  modeArea: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 12,
  },

  modeRow: {
    flexDirection: 'row',
    gap: 12,
  },

  modeButton: {
    flex: 1,
    minHeight: 132,
    borderWidth: 1.8,
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modeIcon: {
    fontSize: 34,
    marginBottom: 8,
  },

  modeText: {
    fontSize: 21,
    fontWeight: 'bold',
  },

  modeDescription: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 7,
    textAlign: 'center',
  },

  loginCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 20,
    elevation: 2,
  },

  loginTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 18,
  },

  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 8,
    marginTop: 11,
  },

  input: {
    height: 56,
    borderWidth: 1.5,
    borderRadius: 11,
    paddingHorizontal: 14,
    fontSize: 17,
    color: '#333333',
  },

  loginButton: {
    height: 58,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  linkRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 19,
  },

  linkText: {
    fontSize: 15,
    fontWeight: '600',
  },

  linkDivider: {
    color: '#CCCCCC',
    marginHorizontal: 14,
    fontSize: 15,
  },

  signupArea: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  signupText: {
    fontSize: 15,
    color: '#666666',
  },

  signupButton: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  footer: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 13,
    marginTop: 28,
  },
});
