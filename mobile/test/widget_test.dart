import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/main.dart';

void main() {
  testWidgets('Travora driver app starts on login page', (WidgetTester tester) async {
    await tester.pumpWidget(const TravoraDriverApp());
    expect(find.text('Travora Driver App'), findsOneWidget);
    expect(find.text('Sign In'), findsOneWidget);
  });
}
