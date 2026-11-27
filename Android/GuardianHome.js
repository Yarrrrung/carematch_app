
import React from 'react';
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

const PINK = '#D95791';
const PINK_DARK = '#C23D78';
const BG = '#FCE8F0';

export default function GuardianHome({
  onLogout = () => {},
  caregiverStatus = 'pending',
  clockInTime = null,
  clockOutTime = null,
}) {
  const menus = [
    { icon: '📅', title: '예약 관리' },
    { icon: '🔍', title: '간병인 찾기' },
    { icon: '📝', title: '서류 등록' },
    { icon: '🤝', title: '매칭 관리' },
    { icon: '🏥', title: '병원 동행' },
    { icon: '❤️', title: '즐겨찾기' },
    { icon: '⭐', title: '이용 후기' },
    { icon: '💳', title: '결제 내역' },
  ];

  const statusInfo = {
    pending: {
      title: '담당 간병인 배정 진행 중',
      detail: '매칭 진행 중',
      color: PINK,
    },
    assigned: {
      title: '간병인 배정 완료',
      detail: '배정 완료',
      color: '#18885B',
    },
    working: {
      title: '간병인 근무 중',
      detail: clockInTime ? `근무 시작 ${clockInTime}` : '근무 중',
      color: '#18885B',
    },
    completed: {
      title: '간병 서비스 완료',
      detail: clockOutTime ? `근무 종료 ${clockOutTime}` : '근무 완료',
      color: '#777777',
    },
  };

  const currentStatus =
    statusInfo[caregiverStatus] || statusInfo.pending;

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
            안녕하세요, 보호자님
          </Text>
          <Text style={styles.greetingSubtitle}>
            필요한 도움을 편리하게 연결해 드려요.
          </Text>
        </View>

        <View style={styles.serviceCard}>
          <View style={styles.serviceHeader}>
            <Text style={styles.sectionTitle}>
              이용 중인 서비스
            </Text>

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: `${currentStatus.color}18` },
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  { color: currentStatus.color },
                ]}
              >
                {currentStatus.detail}
              </Text>
            </View>
          </View>

          <View style={styles.hospitalBox}>
            <Text style={styles.hospitalName}>
              🏥 서울 ○○병원
            </Text>
            <Text style={styles.serviceDetail}>
              일반 간병 · 11월 27일 ~ 30일
            </Text>
            <Text style={styles.serviceDetail}>
              담당 간병인: 배정 정보 확인
            </Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusDot}>●</Text>
            <Text style={styles.statusDescription}>
              {currentStatus.title}
            </Text>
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
    color: PINK_DARK,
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
    borderColor: PINK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    fontSize: 19,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: PINK,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  logoutText: {
    color: PINK_DARK,
    fontSize: 15,
    fontWeight: 'bold',
  },
  greeting: {
    marginBottom: 20,
  },
  greetingTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#71324E',
    marginBottom: 6,
  },
  greetingSubtitle: {
    fontSize: 16,
    color: '#88566D',
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: PINK,
    borderRadius: 17,
    padding: 15,
    marginBottom: 22,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#71324E',
  },
  statusBadge: {
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  statusBadgeText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  hospitalBox: {
    backgroundColor: '#FFF5F9',
    borderRadius: 11,
    padding: 12,
    marginBottom: 12,
  },
  hospitalName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#71324E',
    marginBottom: 7,
  },
  serviceDetail: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    color: PINK,
    fontSize: 13,
    marginRight: 7,
  },
  statusDescription: {
    color: PINK_DARK,
    fontSize: 16,
    fontWeight: 'bold',
  },
  menuSectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#71324E',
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
    borderColor: PINK,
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
    color: '#71324E',
  },
  bottomNavigation: {
    height: 76,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1.5,
    borderTopColor: PINK,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: PINK,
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
    color: PINK_DARK,
    fontWeight: 'bold',
  },
});
