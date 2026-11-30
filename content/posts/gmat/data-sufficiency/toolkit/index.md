---
recent: false
title: "DS-2 The DS Toolkit"
date: 2022-03-22T11:00:00+05:30
description: The four tools for proving sufficiency, each with a worked question.
menu:
  sidebar:
    name: DS-2 The DS Toolkit
    identifier: gmat-ds-toolkit
    parent: gmat-ds
    weight: 15
hero: images/cover.jpg
tags: ["MBA","GMAT", "DS"]
categories: ["GMAT"]
math: true
---
There are 4 data sufficiency tools we need to use.

## 1. Manipulate Algebraically

- The safest & most efficient way to show sufficiency.
- Often, it’s more important to manipulate the question than the statements.

**Question:** What is the value of $x^2 - y^2$?

(1) $x + y = 0$<br>
(2) $x + y = 2x$

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(D)**

(1) $x^2 - y^2 = (x+y)(x-y)$. Since $x + y = 0$, the expression is 0 & the statement is sufficient.

(2) $x + y = 2x$ rearranges to $x = y$, i.e. $x - y = 0$. So again $x^2 - y^2 = 0$ & the statement is sufficient.

{{< /alert >}}
</details>

## 2. Use Conceptual Understanding

- Best for arithmetic problems (***ratios, percents, the number line, etc.***).
- Pick some numbers if it can’t be done conceptually.
- Be careful of the exceptions to concepts you think you understand well.

**Question:** Is integer $k$ a prime number?

(1) $k = 10! + m$, where $1 < m < 8$<br>
(2) $k$ is a multiple of 7

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(A)**

(1) $10! = 1 \cdot 2 \cdot 3 \cdots 7 \cdots 10$, so for $m \in [2, 7]$, $10! + m$ is always divisible by $m$. It is never prime: sufficient.

(2) 7 itself is a multiple of 7, yet prime. So we can’t be certain.<br>
The key fallacy here would be carrying information from (1) into (2), which makes us forget that the number can be 7 itself.

{{< /alert >}}
</details>

## 3. Play Devil’s Advocate & Pick Numbers

- Only use when necessary. ***<mark>Time-consuming & error-prone.</mark>***
- Don’t pick the same type of numbers. Smartly pick from different domains.
- Good for ***quotient/remainder and scenario-driven min/max word problems***.

<details><summary><b><u>Domains to check</u></b></summary>
{{< alert type="secondary" >}}

1. Positive/negative
2. Odd/even
3. Non-integers
4. Prime factors
5. 0/1

{{< /alert >}}
</details>

**Question:** If $x$ is a positive integer less than 30, is $x$ odd?

(1) When $x$ is divided by 3, the remainder is 2<br>
(2) When $x$ is divided by 5, the remainder is 2

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(E)**

(1) Both 8 & 11 leave remainder 2 when divided by 3.

(2) Both 7 & 12 leave remainder 2 when divided by 5.

(1) + (2) Both 17 & ***<u>2</u>*** leave remainder 2 when divided by 3 and by 5.

Thinking of 2 sometimes eludes us.

{{< /alert >}}
</details>

## 4. Just Do It

- Just do the math until you see the answer.
- Good for ***quadratics, inequalities, and word problems***.

**Question:** Is $y$ a positive number?

(1) $2x + y > 27$<br>
(2) $x - 3y < 24$

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(E)**

Neither inequality alone can give an answer. Combining them ($2x < 48 + 6y$ from (2), so $27 < 2x + y < 48 + 7y$) gives $y > -3$. But even this is insufficient to answer the question.

{{< /alert >}}
</details>

<small>Cover photo by Louis Hansel on [Unsplash](https://unsplash.com/photos/Rf9eElW3Qxo).</small>
