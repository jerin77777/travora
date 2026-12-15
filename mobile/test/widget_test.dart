import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/main.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  testWidgets('Travora driver app starts on login page when no session is saved', (WidgetTester tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.pumpWidget(const TravoraDriverApp());
    await tester.pumpAndSettle();
    expect(find.text('Travora Driver App'), findsOneWidget);
    expect(find.text('Sign In'), findsOneWidget);
  });
}
