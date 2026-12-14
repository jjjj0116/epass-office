/**
 * 과제 폼(결재 상신) 4주차 분기 — 1기 12/16 작업
 * 「주차」에서 4주차를 고르면 「포트폴리오 링크」 · 「전환 소감」 칸으로, 1~3주차는 기존 칸으로 갑니다.
 * 사용법: script.google.com → 새 프로젝트 → 전부 붙여 넣기 → 저장 → addWeek4Branch 실행 → 로그 확인
 * 여러 번 실행해도 4주차 칸이 이미 있으면 다시 만들지 않습니다.
 */
function addWeek4Branch() {
  var NAME = '결재 상신 — (주)이패스상사 경영지원팀';
  var files = DriveApp.getFilesByName(NAME);
  if (!files.hasNext()) { Logger.log('폼을 찾지 못했습니다: ' + NAME); return; }
  var f = FormApp.openById(files.next().getId());
  var items = f.getItems();
  var find = function (t) { for (var i = 0; i < items.length; i++) if (items[i].getTitle() === t) return items[i]; return null; };
  if (find('포트폴리오 링크')) { Logger.log('이미 4주차 칸이 있습니다. 바꾸지 않았습니다.'); return; }

  var weekItem = find('주차');
  if (!weekItem || weekItem.getType() !== FormApp.ItemType.LIST) { Logger.log('「주차」 목록 질문을 찾지 못했습니다.'); return; }

  // 1) 1~3주차 구간: 「주차」 바로 뒤에 구간 나누기
  var p13 = f.addPageBreakItem().setTitle('1~3주차 결재 상신')
    .setHelpText('점검표를 붙여 넣고 마감 폴더 압축 파일(01_원자료 제외)을 올립니다.');
  f.moveItem(p13.getIndex(), weekItem.getIndex() + 1);

  // 2) 4주차 구간: 맨 끝에 구간 + 두 칸. 1~3주차 구간이 끝나면 바로 제출
  var p4 = f.addPageBreakItem().setTitle('4주차 포트폴리오 제출')
    .setHelpText('노션 포트폴리오 링크와, 결재함 4주차 점검표에서 복사한 글을 붙여 넣습니다. 압축 파일은 올리지 않습니다.');
  p4.setGoToPage(FormApp.PageNavigationType.SUBMIT);
  f.addTextItem().setTitle('포트폴리오 링크')
    .setHelpText('노션 포트폴리오 페이지에서 링크 공유를 켜고 복사한 주소를 붙여 넣어 주세요.')
    .setRequired(true);
  f.addParagraphTextItem().setTitle('전환 소감')
    .setHelpText('사무실 결재함 4주차 점검표에서 「점검표 복사하기」를 누르면 전환 소감도 함께 복사됩니다. 그대로 붙여 넣어 주세요.')
    .setRequired(true);

  // 3) 「주차」 선택에 따라 이동
  var list = weekItem.asListItem();
  list.setChoices([
    list.createChoice('1주차', p13), list.createChoice('2주차', p13), list.createChoice('3주차', p13),
    list.createChoice('4주차', p4)
  ]);

  // 4) 안내문
  f.setDescription(
    '한 주 업무를 마치면 결재를 올립니다.\n' +
    '1~3주차: 결재함의 「금일 결재 전 점검표」를 복사해 「점검표 숫자」 칸에 붙여 넣고, 마감 폴더 압축 파일(01_원자료 제외)을 올립니다.\n' +
    '4주차: 「포트폴리오 링크」 칸에 노션 링크를, 「전환 소감」 칸에 결재함 4주차 점검표 복사 글을 붙여 넣습니다.\n' +
    '마감 일시는 오픈채팅 공지를 확인해 주세요.');

  Logger.log('완료. 편집 주소에서 「미리보기」로 1주차 · 4주차를 각각 골라 확인해 주세요: ' + f.getEditUrl());
}
