import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  primary: '#0ea5e9', // Light blue from screenshots
  primaryDark: '#0284c7',
  bg: '#f8fafc',
  white: '#ffffff',
  textDark: '#0f172a',
  textGray: '#64748b',
  border: '#e2e8f0',
  redBg: '#fef2f2',
  redText: '#ef4444',
  greenBg: '#f0fdf4',
  greenText: '#22c55e',
};

export const styles = StyleSheet.create({
  // Global
  safeArea: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, backgroundColor: COLORS.bg },
  
  // Auth
  authContainer: { flex: 1, backgroundColor: COLORS.white, justifyContent: 'center', paddingHorizontal: 30 },
  authLogoBox: { width: 100, height: 100, backgroundColor: '#eef6ff', borderRadius: 24, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginBottom: 24 },
  authTitle: { fontSize: 32, fontWeight: '800', color: COLORS.textDark, textAlign: 'center', marginBottom: 8, letterSpacing: -0.5 },
  authSubtitle: { fontSize: 16, color: COLORS.textGray, textAlign: 'center', marginBottom: 40 },
  authInputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 16, paddingHorizontal: 16, height: 60, marginBottom: 16, backgroundColor: '#fcfcfc' },
  authInput: { flex: 1, fontSize: 16, color: COLORS.textDark, marginLeft: 12 },
  authBtn: { backgroundColor: COLORS.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 10, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 8 },
  authBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  authForgot: { color: COLORS.primary, fontSize: 14, fontWeight: '600', alignSelf: 'center', marginTop: 24 },

  // Home Header
  homeHeader: { backgroundColor: COLORS.primary, paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingBottom: 24, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  homeGreeting: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  homeNameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  homeName: { fontSize: 24, fontWeight: '800', color: COLORS.white },
  homeAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  homeAvatarText: { color: COLORS.white, fontSize: 18, fontWeight: '700' },

  // Segment Filter
  filterContainer: { flexDirection: 'row', backgroundColor: '#e2e8f0', borderRadius: 12, marginHorizontal: 20, marginTop: 20, padding: 4 },
  filterBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
  filterBtnActive: { backgroundColor: COLORS.white, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  filterText: { fontSize: 14, fontWeight: '600', color: COLORS.textGray },
  filterTextActive: { color: COLORS.textDark, fontWeight: '700' },

  // Cards
  card: { backgroundColor: COLORS.white, marginHorizontal: 20, marginTop: 16, borderRadius: 24, padding: 16, flexDirection: 'row', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 3 },
  cardImgBox: { width: 90, height: 90, borderRadius: 16, backgroundColor: '#f1f5f9', marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  cardImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  cardContent: { flex: 1, justifyContent: 'space-between' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: 4 },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardMeta: { fontSize: 13, color: COLORS.textGray, marginLeft: 4, marginRight: 12 },
  statusPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: 'flex-start' },
  statusPillText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },

  // NavBar
  navBar: { flexDirection: 'row', backgroundColor: COLORS.white, paddingBottom: Platform.OS === 'ios' ? 30 : 16, paddingTop: 10, borderTopWidth: 1, borderColor: COLORS.border, justifyContent: 'space-between', paddingHorizontal: 10 },
  navItem: { alignItems: 'center', flex: 1, paddingVertical: 10 },
  navText: { fontSize: 11, fontWeight: '600', color: COLORS.textGray, marginTop: 4 },
  navTextActive: { color: COLORS.primary },
  fabWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fab: { position: 'absolute', top: -30, width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 8 },

  // Generic Header (Back arrow)
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingBottom: 20, backgroundColor: COLORS.white, borderBottomWidth: 1, borderColor: COLORS.border },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.textDark, marginLeft: 16 },

  // Form
  formScroll: { flex: 1, backgroundColor: COLORS.white },
  formPadding: { padding: 20 },
  formGroup: { marginBottom: 20 },
  formLabel: { fontSize: 12, fontWeight: '800', color: COLORS.primary, letterSpacing: 1, marginBottom: 8, marginTop: 24, textTransform: 'uppercase' },
  formInputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: 16, paddingHorizontal: 16, height: 60, backgroundColor: COLORS.white },
  formInput: { flex: 1, fontSize: 16, color: COLORS.textDark, fontWeight: '500' },
  photoBox: { borderWidth: 2, borderColor: '#cbd5e1', borderStyle: 'dashed', borderRadius: 24, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc', marginTop: 24, overflow: 'hidden' },
  photoBoxText: { color: COLORS.textGray, fontWeight: '600', marginTop: 12, fontSize: 14 },
  submitBtn: { backgroundColor: COLORS.textDark, paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 40, marginBottom: 40, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  submitBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },

  // Detail View
  detailImgWrap: { height: width * 0.8, backgroundColor: '#f1f5f9', width: '100%' },
  detailImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  detailTopNav: { position: 'absolute', top: Platform.OS === 'ios' ? 50 : 30, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', zIndex: 10 },
  detailNavCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  detailSheet: { flex: 1, backgroundColor: COLORS.white, borderTopLeftRadius: 32, borderTopRightRadius: 32, marginTop: -32, padding: 24 },
  detailHandle: { width: 48, height: 6, borderRadius: 3, backgroundColor: '#cbd5e1', alignSelf: 'center', marginBottom: 24 },
  detailTitle: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, marginBottom: 8 },
  detailDesc: { fontSize: 16, color: COLORS.textGray, lineHeight: 24, marginBottom: 24 },
  detailStatusCard: { backgroundColor: COLORS.greenBg, padding: 16, borderRadius: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  detailStatusIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  detailLocCard: { backgroundColor: '#f1f5f9', padding: 16, borderRadius: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
  msgBtn: { backgroundColor: COLORS.primary, paddingVertical: 18, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },

  // Chat
  msgList: { padding: 20, paddingBottom: 100 },
  msgBubble: { padding: 16, borderRadius: 20, maxWidth: '80%', marginBottom: 12 },
  msgBubbleSelf: { backgroundColor: COLORS.primary, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  msgBubbleOther: { backgroundColor: '#f1f5f9', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  msgTextSelf: { color: COLORS.white, fontSize: 16 },
  msgTextOther: { color: COLORS.textDark, fontSize: 16 },
  msgInputRow: { flexDirection: 'row', padding: 16, backgroundColor: COLORS.white, borderTopWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  msgInput: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 24, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12, fontSize: 16, marginRight: 12, maxHeight: 100, minHeight: 48 },
  msgSendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  
  // Modals
  modalOverlay: { flex: 1, backgroundColor: 'rgba(30, 41, 59, 0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  modalCloseText: { fontSize: 16, fontWeight: '600', color: '#0ea5e9' },
  modalScroll: { padding: 10 },
  modalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginHorizontal: 10, marginBottom: 4 },
  modalItemSelected: { backgroundColor: '#f0f9ff' },
  modalItemText: { fontSize: 16, color: '#475569', fontWeight: '500' },
  modalItemTextSelected: { color: '#0ea5e9', fontWeight: '700' },

  chatBubbleSelf: { backgroundColor: COLORS.primary, padding: 16, borderRadius: 20, borderBottomRightRadius: 4, alignSelf: 'flex-end', maxWidth: '80%', marginBottom: 12 },
  chatBubbleOther: { backgroundColor: '#f1f5f9', padding: 16, borderRadius: 20, borderBottomLeftRadius: 4, alignSelf: 'flex-start', maxWidth: '80%', marginBottom: 12 },
  chatTextSelf: { color: COLORS.white, fontSize: 16 },
  chatTextOther: { color: COLORS.textDark, fontSize: 16 },
  chatInputWrap: { flexDirection: 'row', padding: 16, backgroundColor: COLORS.white, borderTopWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  chatInput: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 24, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12, fontSize: 16, marginRight: 12, maxHeight: 100, minHeight: 48 },
  chatSendBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
});
