/* Ring Simulator — gramática del subset de C soportado.
 *
 * Notas:
 * - Los "keywords" reservados son solo for/while/if/else/break. Todo lo demás
 *   (fork, pipe, dup2, close, read, write, wait, fprintf, sprintf, stderr,
 *   stdout, null, getpid, getppid, strlen, random, signal...) son identificadores
 *   regulares que el codegen inspecciona al ver una llamada a función.
 * - El lexer ignora comentarios y whitespace.
 * - Precedencias al estilo Bison.
 * - El AST es un árbol JSON; el codegen lo aplana a Instr[].
 */

%lex

%%

\s+                                     /* skip whitespace */
"/*"([^*]|\*+[^*/])*\*+"/"              /* skip block comment */
"//".*                                  /* skip line comment */
"#".*                                   /* skip legacy simulator directive */

"for"                                   return 'FOR';
"while"                                 return 'WHILE';
"if"                                    return 'IF';
"else"                                  return 'ELSE';
"break"                                 return 'BREAK';
"int"                                   return 'INT';
"char"                                  return 'CHAR';
"shared"                                return 'SHARED';
"semaphore"                             return 'SEMAPHORE';

[0-9]+                                  return 'NUMBER';
\"([^\\\"\n]|\\.)*\"                    return 'STRING';
[a-zA-Z_][a-zA-Z0-9_]*                  return 'IDENT';

"=="                                    return 'EQ';
"!="                                    return 'NEQ';
"<="                                    return 'LEQ';
">="                                    return 'GEQ';
"&&"                                    return 'AND';
"||"                                    return 'OR';
"++"                                    return 'INC';
"--"                                    return 'DEC';

"+"                                     return '+';
"-"                                     return '-';
"*"                                     return '*';
"/"                                     return '/';
"<"                                     return '<';
">"                                     return '>';
"="                                     return '=';
"!"                                     return '!';
"("                                     return '(';
")"                                     return ')';
"{"                                     return '{';
"}"                                     return '}';
"["                                     return '[';
"]"                                     return ']';
","                                     return ',';
";"                                     return ';';

<<EOF>>                                 return 'EOF';
.                                       return 'INVALID';

/lex

%right '='
%left OR
%left AND
%left EQ NEQ
%left '<' '>' LEQ GEQ
%left '+' '-'
%left '*' '/'
%right '!' UMINUS

%nonassoc IFX
%nonassoc ELSE

%start program

%%

program
    : stmt_list EOF
        { return { type: 'Program', body: $1 }; }
    ;

stmt_list
    :                                   { $$ = []; }
    | stmt_list stmt                    { $1.push($2); $$ = $1; }
    | stmt_list decl                    { $1.push($2); $$ = $1; }
    ;

decl
    : INT IDENT ';'
        { $$ = { type: 'Decl', declKind: 'int', name: $2, shared: false, initial: null, loc: @$.first_line }; }
    | INT IDENT '=' expr ';'
        { $$ = { type: 'Decl', declKind: 'int', name: $2, shared: false, initial: $4, loc: @$.first_line }; }
    | CHAR IDENT ';'
        { $$ = { type: 'Decl', declKind: 'char', name: $2, shared: false, initial: null, loc: @$.first_line }; }
    | CHAR IDENT '=' expr ';'
        { $$ = { type: 'Decl', declKind: 'char', name: $2, shared: false, initial: $4, loc: @$.first_line }; }
    | SHARED INT IDENT ';'
        { $$ = { type: 'Decl', declKind: 'int', name: $3, shared: true, initial: null, loc: @$.first_line }; }
    | SHARED INT IDENT '=' expr ';'
        { $$ = { type: 'Decl', declKind: 'int', name: $3, shared: true, initial: $5, loc: @$.first_line }; }
    | SHARED CHAR IDENT ';'
        { $$ = { type: 'Decl', declKind: 'char', name: $3, shared: true, initial: null, loc: @$.first_line }; }
    | SHARED CHAR IDENT '=' expr ';'
        { $$ = { type: 'Decl', declKind: 'char', name: $3, shared: true, initial: $5, loc: @$.first_line }; }
    | SEMAPHORE IDENT '=' expr ';'
        { $$ = { type: 'Decl', declKind: 'semaphore', name: $2, shared: true, initial: $4, loc: @$.first_line }; }
    ;

stmt
    : ';'                               { $$ = { type: 'Empty', loc: @$.first_line }; }
    | expr ';'                          { $$ = { type: 'ExprStmt', expr: $1, loc: @$.first_line }; }
    | block                             { $$ = $1; }
    | IF '(' expr ')' stmt              %prec IFX
        { $$ = { type: 'If', test: $3, then: $5, else: null, loc: @$.first_line }; }
    | IF '(' expr ')' stmt ELSE stmt
        { $$ = { type: 'If', test: $3, then: $5, else: $7, loc: @$.first_line }; }
    | FOR '(' expr_opt ';' expr_opt ';' expr_opt ')' stmt
        { $$ = { type: 'For', init: $3, test: $5, step: $7, body: $9, loc: @$.first_line }; }
    | WHILE '(' expr ')' stmt
        { $$ = { type: 'While', test: $3, body: $5, loc: @$.first_line }; }
    | BREAK ';'                         { $$ = { type: 'Break', loc: @$.first_line }; }
    ;

block
    : '{' stmt_list '}'                 { $$ = { type: 'Block', body: $2, loc: @$.first_line }; }
    ;

expr_opt
    :                                   { $$ = null; }
    | expr                              { $$ = $1; }
    ;

expr
    : assignment                        { $$ = $1; }
    ;

assignment
    : logical_or                        { $$ = $1; }
    | logical_or '=' assignment
        {
          if ($1.type !== 'Var' && $1.type !== 'Index')
            throw new Error('invalid assignment target at line ' + @1.first_line);
          $$ = { type: 'Assign', target: $1, value: $3 };
        }
    ;

logical_or
    : logical_and                       { $$ = $1; }
    | logical_or OR logical_and         { $$ = { type: 'Bin', op: '||', l: $1, r: $3 }; }
    ;

logical_and
    : equality                          { $$ = $1; }
    | logical_and AND equality          { $$ = { type: 'Bin', op: '&&', l: $1, r: $3 }; }
    ;

equality
    : relational                        { $$ = $1; }
    | equality EQ relational            { $$ = { type: 'Bin', op: '==', l: $1, r: $3 }; }
    | equality NEQ relational           { $$ = { type: 'Bin', op: '!=', l: $1, r: $3 }; }
    ;

relational
    : additive                          { $$ = $1; }
    | relational '<' additive           { $$ = { type: 'Bin', op: '<',  l: $1, r: $3 }; }
    | relational '>' additive           { $$ = { type: 'Bin', op: '>',  l: $1, r: $3 }; }
    | relational LEQ additive           { $$ = { type: 'Bin', op: '<=', l: $1, r: $3 }; }
    | relational GEQ additive           { $$ = { type: 'Bin', op: '>=', l: $1, r: $3 }; }
    ;

additive
    : multiplicative                    { $$ = $1; }
    | additive '+' multiplicative       { $$ = { type: 'Bin', op: '+', l: $1, r: $3 }; }
    | additive '-' multiplicative       { $$ = { type: 'Bin', op: '-', l: $1, r: $3 }; }
    ;

multiplicative
    : unary                             { $$ = $1; }
    | multiplicative '*' unary          { $$ = { type: 'Bin', op: '*', l: $1, r: $3 }; }
    | multiplicative '/' unary          { $$ = { type: 'Bin', op: '/', l: $1, r: $3 }; }
    ;

unary
    : postfix                           { $$ = $1; }
    | '!' unary                         { $$ = { type: 'Unary', op: '!', e: $2 }; }
    | '-' unary  %prec UMINUS           { $$ = { type: 'Unary', op: '-', e: $2 }; }
    ;

postfix
    : primary                           { $$ = $1; }
    | IDENT INC                         { $$ = { type: 'Incr', name: $1 }; }
    | IDENT DEC                         { $$ = { type: 'Decr', name: $1 }; }
    | IDENT '(' arg_list ')'            { $$ = { type: 'Call', name: $1, args: $3 }; }
    ;

primary
    : NUMBER                            { $$ = { type: 'Num', value: Number($1) }; }
    | STRING                            { $$ = { type: 'Str', value: JSON.parse($1) }; }
    | IDENT                             { $$ = { type: 'Var', name: $1 }; }
    | IDENT '[' expr ']'                { $$ = { type: 'Index', name: $1, idx: $3 }; }
    | '(' expr ')'                      { $$ = $2; }
    ;

arg_list
    :                                   { $$ = []; }
    | arg_list_ne                       { $$ = $1; }
    ;

arg_list_ne
    : expr                              { $$ = [$1]; }
    | arg_list_ne ',' expr              { $1.push($3); $$ = $1; }
    ;
