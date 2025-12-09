import { DynamicStack } from './DynamicStack';

/**
 * InfixConverter - Converts infix expressions to postfix notation
 * Using EXACT precedence and associativity rules as specified
 */
export class InfixConverter {
  /**
   * Precedence function - EXACT as specified:
   * + - : 3 (highest)
   * * / : 2
   * ^   : 1 (lowest)
   */
  private static precedence(op: string): number {
    if (op === '+' || op === '-') return 3;
    if (op === '*' || op === '/') return 2;
    if (op === '^') return 1;
    return 0;
  }

  /**
   * Associativity Rules - EXACT as specified:
   * ^ → left-to-right (returns true)
   * *, /, +, - → right-to-left (returns false)
   */
  private static isLeftAssociative(op: string): boolean {
    return op === '^';
  }

  /**
   * Check if character is an operator
   */
  private static isOperator(ch: string): boolean {
    return ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^';
  }

  /**
   * Check if character is an operand (letter or digit)
   */
  private static isOperand(ch: string): boolean {
    return /[a-zA-Z0-9]/.test(ch);
  }

  /**
   * Convert infix expression to postfix notation
   * @param infix - The infix expression string
   * @returns The postfix expression string
   */
  public static infixToPostfix(infix: string): string {
    const stack = new DynamicStack();
    let result = '';

    // Remove all whitespace from input
    const cleanInfix = infix.replace(/\s/g, '');

    for (let i = 0; i < cleanInfix.length; i++) {
      const ch = cleanInfix[i];

      // If operand, append to result
      if (this.isOperand(ch)) {
        result += ch;
      }
      // If opening parenthesis, push to stack
      else if (ch === '(') {
        stack.push(ch);
      }
      // If closing parenthesis, pop until opening parenthesis
      else if (ch === ')') {
        while (!stack.isEmpty() && stack.peek() !== '(') {
          result += stack.pop();
        }
        // Remove the opening parenthesis
        stack.pop();
      }
      // If operator
      else if (this.isOperator(ch)) {
        while (!stack.isEmpty() && stack.peek() !== '(') {
          const topOp = stack.peek()!;
          const topPrecedence = this.precedence(topOp);
          const currentPrecedence = this.precedence(ch);

          // For left-associative (^): pop if top has >= precedence
          // For right-associative (+, -, *, /): pop if top has > precedence
          if (this.isLeftAssociative(ch)) {
            if (topPrecedence >= currentPrecedence) {
              result += stack.pop();
            } else {
              break;
            }
          } else {
            if (topPrecedence > currentPrecedence) {
              result += stack.pop();
            } else {
              break;
            }
          }
        }
        stack.push(ch);
      }
    }

    // Pop remaining operators from stack
    while (!stack.isEmpty()) {
      result += stack.pop();
    }

    return result;
  }
}
