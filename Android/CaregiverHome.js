
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';

const GREEN = '#18885B';
const BG = '#E8F7EF';

export default function CaregiverHome({
  onLogout = () => {},
  onWorkStatusChange = () => {},
}) {
  const [workStatus, setWorkStatus] = useState('pending');
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);

  const menus = [
    { icon: '📅', title: '내 일정' },
    { icon: '🔍', title: '일자리 찾기' },
    { icon: '📄', title: '간병활동내용' },
    { icon: '📋', title: '지원 현황' },
    { icon: '🤝', title: '매칭 관리' },
    { icon: '💰', title: '수익 정산' },
    { icon: '⭐', title: '평가 후기' },
    { icon: '👤', title: '프로필' },
  ];

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const handleClockIn = () => {
    if (workStatus !== 'pending') {
      Alert.alert(
        '안내',
        '이미 근무가 시작되었거나 완료되었습니다.'
      );
      return;
    }

    const time = getCurrentTime();

    setClockInTime(time);
    setWorkStatus('working');

    onWorkStatusChange({
      status: 'working',
      clockInTime: time,
      clockOutTime: null,
    });

    Alert.alert(
      '근무시작',
      `${time} 근무가 시작되었습니다.`
    );
  };

  const handleClockOut = () => {
    if (workStatus !== 'working') {
      Alert.alert('안내', '먼저 클락인을 진행해 주세요.');
      return;
    }

    const time = getCurrentTime();

    setClockOutTime(time);
    setWorkStatus('completed');

    onWorkStatusChange({
      status: 'completed',
      clockInTime,
      clockOutTime: time,
    });

    Alert.alert(
      '근무종료',
      `${time} 근무가 종료되었습니다.`
    );
  };

  const handleMenu = (title) => {
    Alert.alert(title, '다음 개발 단계에서 연결할 예정입니다.');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={BG} barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logoArea}>
            <Text style={styles.logoIcon}>👥</Text>
            <Text style={styles.logoText}>CARE MATCH</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() =>
                Alert.alert('알림', '새로운 알림이 없습니다.')
              }
            >
              <Text style={styles.notificationText}>🔔</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Text style={styles.logoutText}>로그아웃</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>
            안녕하세요, 간병인님
          </Text>
          <Text style={styles.greetingSubtitle}>
            오늘도 안전하고 따뜻한 돌봄을 응원합니다.
          </Text>
        </View>

        <View style={styles.workCard}>
          <View style={styles.workHeader}>
            <Text style={styles.sectionTitle}>오늘의 근무</Text>

            <View
              style={[
                styles.statusBadge,
                workStatus === 'working'
                  ? styles.workingBadge
                  : workStatus === 'completed'
                  ? styles.completedBadge
                  : styles.pendingBadge,
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  workStatus === 'working'
                    ? styles.workingText
                    : workStatus === 'completed'
                    ? styles.completedText
                    : styles.pendingText,
                ]}
              >
                {workStatus === 'working'
                  ? '근무 중'
                  : workStatus === 'completed'
                  ? '근무 완료'
                  : '근무 예정'}
              </Text>
            </View>
          </View>

          <View style={styles.hospitalBox}>
            <Text style={styles.hospitalName}>
              🏥 서울 ○○병원
            </Text>
            <Text style={styles.workDetail}>
              일반 간병 · 예정 근무시간
            </Text>

            {clockInTime && (
              <Text style={styles.workDetail}>
                근무시작: {clockInTime}
              </Text>
            )}

            {clockOutTime && (
              <Text style={styles.workDetail}>
                근무종료: {clockOutTime}
              </Text>
            )}
          </View>

          <View style={styles.clockButtons}>
            <TouchableOpacity
              style={[
                styles.clockInButton,
                workStatus !== 'pending' && styles.disabledButton,
              ]}
              onPress={handleClockIn}
              disabled={workStatus !== 'pending'}
              activeOpacity={0.8}
            >
              <Text style={styles.clockInText}>근무시작</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.clockOutButton,
                workStatus !== 'working' &&
                  styles.disabledOutlineButton,
              ]}
              onPress={handleClockOut}
              disabled={workStatus !== 'working'}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.clockOutText,
                  workStatus !== 'working' && styles.disabledText,
                ]}
              >
                근무종료
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.menuSectionTitle}>주요 서비스</Text>

        <View style={styles.menuGrid}>
          {menus.map((menu) => (
            <TouchableOpacity
              key={menu.title}
              style={styles.menuItem}
              activeOpacity={0.75}
              onPress={() => handleMenu(menu.title)}
            >
              <Text style={styles.menuIcon}>{menu.icon}</Text>
              <Text
                style={styles.menuTitle}
                numberOfLines={2}
              >
                {menu.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomNavigation}>
        {[
          ['⌂', '홈'],
          ['▦', '일정'],
          ['▢', '공지사항'],
          ['♙', '마이페이지'],
        ].map(([icon, title], index) => (
          <TouchableOpacity
            key={title}
            style={styles.navItem}
            onPress={() =>
              index === 0
                ? null
                : Alert.alert(
                    title,
                    '다음 개발 단계에서 연결할 예정입니다.'
                  )
            }
          >
            <Text
              style={[
                styles.navIcon,
                index === 0 && styles.activeNav,
              ]}
            >
              {icon}
            </Text>
            <Text
              style={[
                styles.navText,
                index === 0 && styles.activeNav,
              ]}
            >
              {title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 24) + 8
        : 48,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 22,
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    fontSize: 22,
    marginRight: 5,
  },
  logoText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: GREEN,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: GREEN,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    fontSize: 19,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  logoutText: {
    color: GREEN,
    fontSize: 15,
    fontWeight: 'bold',
  },
  greeting: {
    marginBottom: 20,
  },
  greetingTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#205C43',
    marginBottom: 6,
  },
  greetingSubtitle: {
    fontSize: 16,
    color: '#527C68',
  },
  workCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 17,
    padding: 15,
    marginBottom: 22,
  },
  workHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#205C43',
  },
  statusBadge: {
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  pendingBadge: {
    backgroundColor: '#EAF5EE',
  },
  workingBadge: {
    backgroundColor: '#DDF4E7',
  },
  completedBadge: {
    backgroundColor: '#EEEEEE',
  },
  statusBadgeText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  pendingText: {
    color: GREEN,
  },
  workingText: {
    color: '#087346',
  },
  completedText: {
    color: '#666666',
  },
  hospitalBox: {
    backgroundColor: '#F2FAF5',
    borderRadius: 11,
    padding: 12,
    marginBottom: 12,
  },
  hospitalName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#205C43',
    marginBottom: 7,
  },
  workDetail: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4,
  },
  clockButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  clockInButton: {
    flex: 1,
    minHeight: 50,
    backgroundColor: GREEN,
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockInText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  clockOutButton: {
    flex: 1,
    minHeight: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockOutText: {
    color: GREEN,
    fontSize: 19,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#AAAAAA',
    borderColor: '#AAAAAA',
  },
  disabledOutlineButton: {
    borderColor: '#BBBBBB',
  },
  disabledText: {
    color: '#999999',
  },
  menuSectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#205C43',
    marginBottom: 12,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItem: {
    width: '48.5%',
    minHeight: 78,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 13,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  menuIcon: {
    fontSize: 27,
    marginRight: 9,
  },
  menuTitle: {
    flex: 1,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: 'bold',
    color: '#205C43',
  },
  bottomNavigation: {
    height: 76,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1.5,
    borderTopColor: GREEN,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: GREEN,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  navIcon: {
    fontSize: 23,
    color: '#888888',
  },
  navText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#777777',
  },
  activeNav: {
    color: GREEN,
    fontWeight: 'bold',
  },
});
