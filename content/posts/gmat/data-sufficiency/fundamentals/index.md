---
recent: false
title: "DS-1 Fundamentals"
date: 2022-03-22T10:00:00+05:30
description: Anatomy of a DS question, value vs. yes/no questions, sufficiency, the decision tree, and the basic approach.
menu:
  sidebar:
    name: DS-1 Fundamentals
    identifier: gmat-ds-fundamentals
    parent: gmat-ds
    weight: 10
hero: images/cover.jpg
tags: ["MBA","GMAT", "DS"]
categories: ["GMAT"]
math: true
---
## Anatomy of a DS Question

{{< img src="images/anatomy.png" align="center" title="Question stem, two statements, and the five fixed answer choices" >}}

<details><summary><b><i><u>The five answer choices (always the same)</u></i></b></summary>
{{< alert type="secondary" >}}

(A) Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient to answer the question asked.<br>
(B) Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient to answer the question asked.<br>
(C) Both statements (1) and (2) TOGETHER are sufficient to answer the question asked, but NEITHER statement ALONE is sufficient.<br>
(D) EACH statement ALONE is sufficient to answer the question asked.<br>
(E) Statements (1) and (2) TOGETHER are NOT sufficient to answer the question asked, and additional data specific to the problem are needed.

{{< /alert >}}
</details>

## Types of DS Questions

There are two general types of DS questions on the GMAT.

### 1. Value Questions

They ask whether we have enough information to determine a ***unique value*** of something.

*What is the value of $x$? · What is the value of $x^2 - y^2$? · What is the value of $a + b$? · What is the value of $1.34n - 1.45$?*

<details><summary><b><i><u>Traps</u></i></b></summary>
{{< alert type="secondary" >}}

- Assuming values to be integers &/or positive.
- Missing restrictions in the problem that *do* guarantee the numbers are integers, and so wrongly letting multiple possibilities creep in.

{{< /alert >}}
</details>

### 2. Yes/No Questions

They don’t ask for a definitive ***value***; they ask whether we have enough information to answer conclusively “yes” or conclusively “no”.

{{< alert type="info" >}}
If a statement (or the statements together) lets us answer conclusively yes OR conclusively no, it is sufficient.
{{< /alert >}}

<details><summary><b><i><u>Traps</u></i></b></summary>
{{< alert type="secondary" >}}

- A statement allows ***multiple values***, but **all of them give the same answer** to the question.
- ***Only NO*** can be obtained from the statement. Since the no is consistent, the statement **is sufficient**.

{{< /alert >}}
</details>

{{< alert type="danger" >}}
Don’t restate value questions as yes/no questions, and don’t restate yes/no questions as value questions.
{{< /alert >}}

## Sufficiency of a Statement

A statement is sufficient when it guarantees **ONLY one** answer to the question.

{{< alert type="danger" >}}
Read the question carefully. ***The statement just has to answer the question with a definite Yes or No.***
{{< /alert >}}

## The DS Decision Tree

#### ***<u>Mandatory sequence of questions:</u>***

1. Is Statement (1) sufficient?
2. Is Statement (2) sufficient?
3. Are Statements (1) + (2) together sufficient?

{{< img src="images/decision-tree.png" align="center" title="DS decision tree" >}}

### Exercise

**1.** Select the statements that are ***alone*** sufficient to answer the question.

Is integer $x$ divisible by 12?

(A) $x$ is the product of 3 consecutive positive integers<br>
(B) $x$ is the product of 3 consecutive even integers<br>
(C) $x$ is the product of 3 consecutive prime numbers<br>
(D) $x^2$ is divisible by 36<br>
(E) $x^2$ is divisible by 72

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

(A) **Insufficient** ($1 \cdot 2 \cdot 3 = 6$, but $2 \cdot 3 \cdot 4 = 24$)

(B) **Sufficient**

(C) **Sufficient.** NOTE that no such number is divisible by 12, so the answer is always no. Overall, the statement is still sufficient.

(D) **Not Sufficient**

(E) **Sufficient.** $x^2 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot k$. For $x$ to be an integer, every prime factor of $x^2$ must appear an even number of times, so $x^2 = 2^4 \cdot 3^2 \cdot k' \Rightarrow x = 2 \cdot 2 \cdot 3 \cdot (\ldots)$, a multiple of 12.

{{< /alert >}}
</details>

**2.** Select the statements that are ***alone*** sufficient to answer the question.

A pet store sells only dogs & cats. If the ratio of dogs to cats is 3:2, how many dogs are in the pet store?

(A) If the number of cats were to double, the ratio would be 3:4<br>
(B) If 3 cats were added, there would be more cats than dogs<br>
(C) If 5 cats and 3 dogs were added, there would be more cats than dogs<br>
(D) If 4 cats and 6 dogs were added, there would be no change to the ratio<br>
(E) If 4 cats were added, there would be twice as many cats as before

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**NS, NS, S, NS, S**

{{< /alert >}}
</details>

### Resource Management

Maximise the value of each statement to glean as much information as possible, but ***be careful not to overvalue a statement.***

## DS Fundamentals

### Approach

1. Read the question carefully to assess what is & ***is not*** in it.
2. Avoid careless assumptions. ***Don’t assume anything unless it’s stated.***
3. Start with the statement that’s easier to assess.
4. Follow the decision tree sequence to eliminate options.

### Exercise

**1.** Is the triangle below equilateral?

![Triangle with angles x, y and z](images/triangle.png)

(1) $x = y$<br>
(2) $z = 50$

**Discussion questions:** 1. What makes this question hard? 2. What is the answer if the question were “Is the triangle above isosceles?”

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(B)**

1. It’s hard because the definitive answer to the question is “no”, which our minds often equate with “eliminate statement 2”. A definitive “no” means the information is sufficient.
2. If the question asked whether the triangle was isosceles, statement 1 alone would be sufficient but not statement 2, making the answer (A).

{{< /alert >}}
</details>

{{< alert type="danger" >}}
***For sufficiency, No is the same as Yes.***
{{< /alert >}}

**2.** What is the value of $x$?

(1) $6 < 2x < 10$<br>
(2) $x^2 = 16$

**Discussion questions:** 1. What are the traps? 2. How close is the answer to being (D)? 3. What would the answer be if the question started with “$x$ is the number of children on a field trip” or “$x$ is the volume, in gallons, of water in a tank”?

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(C)**

1. Assuming $x$ is positive or an integer.
2. It would have been (D) if the nature of $x$ were defined.
3. **Children:** a positive integer, so (1) and (2) are each sufficient: (D).<br>
   **Volume:** positive, so (2) is sufficient: (B).

{{< /alert >}}
</details>

<small>Cover photo by Y on [Unsplash](https://unsplash.com/photos/oG5eBE9QLQA).</small>
