import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/main.dart';

void main() {
  testWidgets('Travora driver app smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const TravoraDriverApp());
    expect(find.text('Travora Driver'), findsOneWidget);
  });
}
