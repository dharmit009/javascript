# Events and Event Handling

**What are events?**

Any action occured on web page raises an event.

> **MDN Definition:** Events are things that happen in the system you are programming, which the system tells you about so your code can react to them.

For example, if the user clicks a button on a webpage, you might want to react to that action by displaying an information box.

This events can be captured using event listeners through which you can program your code to react in a certain way for a particular action.

## Basic Syntax for Event Handling

```html
<h1>apple</h1>
<script>
  let h = document.querySelector("h1");
  h.addEventListener(event, function () {});
</script>
```

## Input Event Handling:

```html
<input type="text" placeholder="name" />

<script>
  let inputBox = document.querySelector("input");
  input.addEventListener("input", () => {
    console.log(inputBox.value);
  });
</script>
```

## Accessing Data from input

There are two ways to access data from `<input>` tag. The data can be accessed through `value` and `data`. let us look at the difference between the both of them.

**Example For value:**

```javascript
let inp = document.querySelector("input");
inp.addEventListener("input", function (x) {
  console.log(x.value);
});
```

**Output:**

```output
d
da
dan
dann
danny

```

**Example For Data:**

```javascript
let inp = document.querySelector("input");
inp.addEventListener("input", function (x) {
  console.log(x.data);
});
```

**Output:**

```output
d
a
n
n
y
```

> **Note:** While using an providing the input if the user presses `backspace` it triggers the event.

## Change Event

Change event gets triggered when there is a changed occured in `<select>` or `<textarea>`.

```html
<h2>Select your device</h2>
<select>
  <option selected disabled>Chooses your Option</option>
  <option value="Nothing"></option>
  <option value="Samsung"></option>
  <option value="Apple"></option>
</select>

<script>
  let selector = document.querySelector("select");
  selector.addEventListener("change", (x) => {});
</script>
```

## Event Bubbling:

**Defination:** Event Bubbling is a DOM event propagation mechanism where event triggered on a child element travels upward through it's ancestor to the root.

```html
<div class="main">
  <div>
    <nav>
      <a href="">about</a>
    </nav>
  </div>
</div>
```
