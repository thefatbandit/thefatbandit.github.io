---
recent: false
title: "DS-3 Playing the Game"
date: 2022-03-22T12:00:00+05:30
description: Leveraging hints, common mistakes, "Why am I here?", not being the sucker, the reward system, and other strategies.
menu:
  sidebar:
    name: DS-3 Playing the Game
    identifier: gmat-ds-game
    parent: gmat-ds
    weight: 20
hero: images/cover.jpg
tags: ["MBA","GMAT", "DS"]
categories: ["GMAT"]
math: true
---
## Leveraging Hints from the Question/Statements

**Question:** A recipe for mixed nuts includes only whole peanuts and cashews and calls for a strict peanut:cashew ratio of 7:3. How many peanuts are in a bag?

**Statement:** The packaging facility guarantees that each bag will contain no fewer than 95 and no more than 105 nuts.

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**Sufficient.**

We’re counting nuts, so the answer is a whole number, and for the 7:3 ratio to hold, the total must be a multiple of 10. In the range 95–105, 100 is the only multiple of 10. So there are *70* peanuts in the bag.

{{< /alert >}}
</details>

{{< alert type="danger" >}}
**Look at the statements in a vacuum & then together.** Think in 2 parts:<br>
1. Look at this statement and only use the information given in it.<br>
2. Leverage clues from the previous statement.
{{< /alert >}}

## Mistakes in DS Questions

- **We think we don’t have enough information, but we do.** Leverage all the assets in the statements and/or the question. **Maximize the resources given.**
- **We think we have enough information, but we don’t.** You didn’t play Devil’s Advocate on the information given. **Always be skeptical of information, especially when it seems too good to be true.**

## Thinking Constructs

### Why am I here?

When you meet a statement that’s obviously insufficient, ask “Why am I here?” The possibilities:

- The information gives you something that makes the other statement sufficient. **It might be a hint about an assumption you made in the other statement.**
    - **Possible answer:** (C)

**OR**

- The information is something you think you need but really don’t, or already know from the other statement.
    - **Possible answer:** (A/B)

**1.** Is $x$ between 0 & 1?

(1) $x^2 < x$<br>
(2) $x$ is positive

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(A)**

(2) alone is obviously insufficient. So “Why is it there?” For (1), $x^2 - x = x(x-1) < 0$. We may think (2) is needed to rule out a negative $x$.

But statement (1) already removes this doubt, since $x^2 > x$ for any negative number. So we don’t need (2).

{{< /alert >}}
</details>

**2.** Set J consists of the terms &#123;2, 7, 12, 17, a&#125;. Is $a > 7$?

(1) $a$ is the median of set J.<br>
(2) Set J does not have a mode.

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(C)**

(2) alone is obviously insufficient: having no mode only means $a \notin \{2, 7, 12, 17\}$.

For (1), we might think that since $a$ is the median, the sorted set is &#123;2, 7, a, 12, 17&#125;, so $a > 7$. But $a$ can be 7. To rule that out we need (2). So (1) + (2) together are sufficient.

{{< /alert >}}
</details>

### Don’t Be the Sucker

{{< alert type="danger" >}}
Easy answer choices are **ONLY** correct on questions well below the **50th** percentile.
{{< /alert >}}

**Example:** Last year, did company X produce more trucks than company Y?

(1) Last year, company X produced 205,000 trucks and company Y produced 150,000 trucks.<br>
(2) ????

- Whatever statement 2 is, it must be difficult, or this problem is well below the 20th percentile! So if (2) *appears sufficient, it probably isn’t*. Similarly, if (2) *appears insufficient, it probably is sufficient*.
- This thought process won’t give you the answer, but it helps you decide whether to play Devil’s Advocate or leverage assets from the question/statements.
- Accepting (2) at face value makes you “the *sucker*”, since the truth is almost surely counterintuitive.

**1.** Julie opened a lemonade stand and sold lemonade in two sizes: a 52-cent (12 oz.) size & a 58-cent (16 oz.) size. How many 52-cent (12 oz.) lemonades did Julie sell?

(1) Julie sold a total of 9 lemonades<br>
(2) The total value of the lemonades Julie sold is <span class="nomath">&#36;4.92</span>

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(B)**

At face value we have 2 equations, $x + y = 9$ and $0.52x + 0.58y = 4.92$, where $x$ & $y$ are whole numbers, so we’d go for the “easy C”. But <mark>do we really need $x + y = 9$?</mark>

Could any other value of $x + y$ work? With 8 drinks, even selling only 58-cent lemonades gives just <span class="nomath">&#36;4.64</span>. With 10, even selling only 52-cent lemonades gives <span class="nomath">&#36;5.20</span>. So 9 is the only possible total that can reach <span class="nomath">&#36;4.92</span>, and (2) alone is sufficient.

{{< /alert >}}
</details>

**2.** For isosceles triangle LMN, what is the measure of angle N?

(1) The lengths of all three sides of triangle LMN are the same<br>
(2) Angle L measures 60 degrees

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(D)**

(1) is obviously sufficient, so we have to fight our instincts on (2).

At first glance it seems insufficient. But there are 2 cases for $\angle L = 60°$:

1. If L is one of the two equal angles, the other equal angle (M or N) is also 60°, so the last angle is 60° too.
2. If L is the odd angle, the remaining 120° splits equally between the other 2 angles, so again every angle is 60°.

{{< /alert >}}
</details>

**3.** A street vendor sells only apples and pineapples. All apples weigh 6.5 ounces and all pineapples weigh 13 ounces. If she sells twice as many apples as pineapples, how many apples does she sell?

(1) She sells 8 more apples than pineapples<br>
(2) She sells an equal amount, by weight, of apples and pineapples.

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(A)**

The question already tells us $A = 2P$.

(1) $2P - P = 8$, so $P = 8$ & $A = 16$. Sufficient.

(2) At first look it seems like an extra equation, so it must be sufficient. But since (1) was obvious, we should be skeptical. Simplifying:

$$
\begin{aligned}
6.5A &= 13P \\
\Rightarrow A &= 2P
\end{aligned}
$$

That is already given in the question! So (2) is insufficient.

{{< /alert >}}
</details>

**4.** $a, b, c, d$ are consecutive integers such that $abcd = 5040$. What is the value of $d$?

(1) $d$ is prime<br>
(2) $a > b > c > d$

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(A)**

At first sight we might go for the “easy D”. So we stay skeptical and look for A or B.

(1) is absolute: $d$ being prime means 7 is the only possible value.

(2) Here we’ve ignored a fundamental rule: **DON’T ASSUME NUMBERS ARE POSITIVE.** $(-7)(-8)(-9)(-10)$ is also a valid set of **integers**, so $d$ could be 7 or $-10$.

{{< /alert >}}
</details>

### The Reward System (very important)

Always keep a skeptical thought process along these lines:

- Before you pick **A**, make sure it’s not **C** or **D**
- Before you pick **B**, make sure it’s not **C** or **D**
- Before you pick **C**, make sure it’s not **A/B** or **E**
- Before you pick **D**, make sure it’s not **A** or **B**
- Before you pick **E**, make sure it’s not **C**

## Additional Strategies

### Contradictions

***If statement (1) gives a definitive “yes”*** to the question, ***statement (2) cannot give a definitive “no”***. It can only give a “maybe yes” or a definitive “yes”.

**Example:** For non-negative integers $x$, $y$, and $z$, is $x^z$ odd?

(1) The product $xz$ is odd<br>
(2) $x = 2^y$

<details><summary><b><i><u>Solution</u></i></b></summary>
{{< alert type="secondary" >}}

**(A)**

$xz$ odd means both $x$ & $z$ are odd. Hence (1) is sufficient.

For $y = 0$, $x = 1$ is odd; for any other $y$, $x$ is even. So (2) is insufficient.

The key takeaway: once (1) tells you “$x$ must be odd”, (2) can’t say “$x$ must be even”. It has to be a “maybe even”.

{{< /alert >}}
</details>

### No News Is Good News

If both statements effectively say the same thing, only ***D or E*** are possible: neither adds anything to the other, so if one is sufficient, so is the other.

## Questions Worth Redoing

- **<u>Veritas Prep:</u>** 18, 40, 42, 65, 68, 73, 79, 86, 90, 92, 93, 95, 100, 104, 105, 107, 110, 111, 117, 118, 120, 122, 123, 125
- **<u>Official Guide (2021):</u>** 284, 301, 305, 320, 321, 342, 355, 360, 362, 363, 375, 378, 388, 390, 392, 393, 406, 407, 409, 410, 417, 420, 424, 431, 439, 440, 442, 449, 452, 460, 474, 477 (error propagation), 479, 481, 486, 489, 491, 492

<small>Cover photo by Felix Mittermeier on [Unsplash](https://unsplash.com/photos/nAjil1z3eLk).</small>
